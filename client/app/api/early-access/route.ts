import { createSign } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";

type GoogleTokenResponse = {
  access_token: string;
};

type ServiceAccountInput = {
  client_email?: string;
  private_key?: string;
};

class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function encodeBase64Url(value: string): string {
  return Buffer.from(value)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function getGoogleAccessToken(
  serviceAccountEmail: string,
  privateKey: string,
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = encodeBase64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = encodeBase64Url(
    JSON.stringify({
      iss: serviceAccountEmail,
      scope: GOOGLE_SHEETS_SCOPE,
      aud: GOOGLE_TOKEN_URL,
      iat: now,
      exp: now + 3600,
    }),
  );
  const unsignedToken = `${header}.${payload}`;

  const signer = createSign("RSA-SHA256");
  signer.update(unsignedToken);
  signer.end();
  const signature = signer
    .sign(privateKey, "base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");

  const jwt = `${unsignedToken}.${signature}`;

  const tokenResponse = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!tokenResponse.ok) {
    const details = await tokenResponse.text();
    throw new ApiError(
      500,
      `Google token request failed (${tokenResponse.status}): ${details}`,
    );
  }

  const tokenPayload = (await tokenResponse.json()) as GoogleTokenResponse;
  return tokenPayload.access_token;
}

function resolveGoogleCredentials() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const range = process.env.GOOGLE_SHEETS_RANGE ?? "EarlyAccess!A:D";
  const jsonCredentials = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const serviceAccountEmailRaw = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKeyRaw = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;

  let serviceAccountEmail = serviceAccountEmailRaw;
  let privateKey = privateKeyRaw;

  if ((!serviceAccountEmail || !privateKey) && jsonCredentials) {
    try {
      const parsed = JSON.parse(jsonCredentials) as ServiceAccountInput;
      serviceAccountEmail = serviceAccountEmail ?? parsed.client_email;
      privateKey = privateKey ?? parsed.private_key;
    } catch {
      throw new ApiError(500, "GOOGLE_SERVICE_ACCOUNT_JSON is not valid JSON.");
    }
  }

  const missing: string[] = [];
  if (!spreadsheetId) missing.push("GOOGLE_SHEETS_SPREADSHEET_ID");
  if (!serviceAccountEmail) missing.push("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  if (!privateKey) missing.push("GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY");

  return {
    spreadsheetId,
    range,
    serviceAccountEmail,
    privateKey,
    missing,
  };
}

function isLocalhostRequest(request: Request): boolean {
  const host = request.headers.get("host") ?? "";
  const origin = request.headers.get("origin") ?? "";
  const referer = request.headers.get("referer") ?? "";
  const value = `${host} ${origin} ${referer}`.toLowerCase();
  return value.includes("localhost") || value.includes("127.0.0.1");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase();

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
    }

    const { spreadsheetId, range, serviceAccountEmail, privateKey, missing } =
      resolveGoogleCredentials();
    const isTest = isLocalhostRequest(request);

    if (missing.length > 0) {
      throw new ApiError(500, `Missing env vars: ${missing.join(", ")}`);
    }

    const emailForAuth = serviceAccountEmail as string;
    const keyForAuth = privateKey as string;
    const normalizedPrivateKey = keyForAuth.replace(/\\n/g, "\n");
    const accessToken = await getGoogleAccessToken(
      emailForAuth,
      normalizedPrivateKey,
    );

    const appendResponse = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values: [[email, new Date().toISOString(), "landing-page", isTest]],
        }),
      },
    );

    if (!appendResponse.ok) {
      const details = await appendResponse.text();
      throw new ApiError(
        500,
        `Google Sheets append failed (${appendResponse.status}): ${details}`,
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ApiError) {
      console.error("[early-access] API error:", error.message);
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    console.error("[early-access] Unexpected error:", error);
    return NextResponse.json(
      { error: "Unable to save email right now. Please try again." },
      { status: 500 },
    );
  }
}

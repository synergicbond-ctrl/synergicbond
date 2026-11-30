import { NextResponse } from "next/server";

// Digital Asset Links for the Android app (android/). Served at
// /.well-known/assetlinks.json through a rewrite in next.config.ts.
//
// When this file lists the SHA-256 fingerprint of the key that signs the app,
// Android trusts the app to open www.synergicbond.com full-screen with no
// browser address bar. Fingerprints are public (they are printed by
// `keytool -list` and shown in Play Console), so they are not secrets.
//
// Set in Vercel, comma-separated (upload key AND Play App Signing key):
//   ANDROID_SHA256_CERT_FINGERPRINTS=AB:CD:...,12:34:...
//   ANDROID_PACKAGE_NAME=com.synergicbond.app   (optional; this is the default)
const FINGERPRINT = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/;

export function GET() {
  const packageName = process.env.ANDROID_PACKAGE_NAME?.trim() || "com.synergicbond.app";
  const fingerprints = (process.env.ANDROID_SHA256_CERT_FINGERPRINTS ?? "")
    .split(",")
    .map((f) => f.trim().toUpperCase())
    .filter((f) => FINGERPRINT.test(f));

  const body =
    fingerprints.length === 0
      ? []
      : [
          {
            relation: ["delegate_permission/common.handle_all_urls"],
            target: {
              namespace: "android_app",
              package_name: packageName,
              sha256_cert_fingerprints: fingerprints,
            },
          },
        ];

  return NextResponse.json(body, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}

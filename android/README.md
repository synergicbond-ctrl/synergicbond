# Synergic Bond — Android app

A **Trusted Web Activity (TWA)**: a real Android / Play Store app that opens
https://www.synergicbond.com full-screen. It uses the phone's Chrome engine, so
login (Supabase), payments, premium access and every new chapter work exactly
as on the website — there is no second codebase to keep in sync. Ship content
to the website and the app has it immediately.

- Package name: `com.synergicbond.app` (permanent once published on Play)
- Min Android 5.0 (API 21), target API 36
- Falls back to a WebView on phones without a TWA-capable browser

## 1. Get a test APK (no setup)

GitHub → **Actions** → **Android app** → open the latest run → download
**synergicbond-debug-apk** → unzip → copy the `.apk` to an Android phone and
open it (allow "install unknown apps"). You can also start a run by hand with
**Run workflow**.

Until step 3 is done the app shows a thin address bar at the top. That is
expected: Android shows it until the website proves it owns the app.

## 2. Create the release signing key (once, keep it safe forever)

On your own computer (needs Java):

```bash
keytool -genkeypair -v -keystore synergicbond-upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

Back the `.jks` file and its passwords up somewhere safe — losing it means you
cannot update the app. **Never commit it.** Then add four repository secrets
(GitHub → Settings → Secrets and variables → Actions):

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | output of `base64 -w0 synergicbond-upload.jks` (macOS: `base64 -i synergicbond-upload.jks`) |
| `ANDROID_KEYSTORE_PASSWORD` | the keystore password |
| `ANDROID_KEY_ALIAS` | `upload` |
| `ANDROID_KEY_PASSWORD` | the key password |

Re-run the workflow: it now also produces **synergicbond-release** (signed
`.apk` + `.aab`) and prints the key's `SHA256:` fingerprint in the log.

## 3. Remove the address bar (Digital Asset Links)

The website serves `/.well-known/assetlinks.json` from
`app/api/android/assetlinks/route.ts`. In Vercel → Project → Settings →
Environment Variables (Production) add:

```
ANDROID_SHA256_CERT_FINGERPRINTS=<upload key SHA256>,<Play App Signing SHA256>
```

The Play App Signing fingerprint is in Play Console → your app → Test and
release → App integrity → App signing. Redeploy, then check
https://www.synergicbond.com/.well-known/assetlinks.json lists them.

## 4. Publish on Google Play

Play Console → Create app → upload the `.aab` from step 2 to Internal testing
first, then Production. Store icon: `android/store/play-icon-512.png`. You will
also need a feature graphic (1024×500), phone screenshots, a privacy policy URL
and the content-rating and data-safety forms.

**Payments policy:** Google Play requires apps that sell digital content or
subscriptions to use Google Play Billing (in India, "user choice billing" lets
you offer Razorpay alongside it after enrolling). Decide this before
submitting the app with the Razorpay checkout reachable from inside it.

## Changing the app

- Website URL / name: `app/src/main/res/values/strings.xml`
- Colours: `app/src/main/res/values/colors.xml` (match `app/manifest.ts`)
- Version shown to users: `versionName` in `app/build.gradle`
  (`versionCode` is the CI run number, so every build can be uploaded)

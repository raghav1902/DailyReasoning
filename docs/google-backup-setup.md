# Turning on "Continue with Google"

The code is finished. The button stays hidden until you do these steps and set `googleBackupOn: true` in `dist/config.js`. There is no password, key or secret to paste into the app: Google recognises it by its package name and signing certificate.

Each learner's backup goes to the hidden app folder in their own Google Drive. You run no server and never receive the data.

## 1. Google Cloud project

1. Open [console.cloud.google.com](https://console.cloud.google.com) and create a project, for example "DailyReasoning".
2. Go to **APIs & Services > Library**, find **Google Drive API** and press **Enable**.

## 2. Consent screen

1. Open **Google Auth Platform** (also shown as "OAuth consent screen") and choose **External**.
2. Fill in the app name, your support email, your website and the public link to your privacy policy.
3. Under **Data access**, add one scope: `https://www.googleapis.com/auth/drive.appdata`.
4. While testing, add your own Gmail under **Audience > Test users**. Before release, press **Publish app**.

## 3. Android clients

Under **Clients**, create a client of type **Android** for each certificate that signs the app. The package name is always `com.mrapps.mindfinity`.

| Build | Where to find its SHA-1 |
|---|---|
| Debug build from Android Studio | In the `android` folder, run `gradlew signingReport` |
| Your upload key | The same command, or Play Console > App integrity |
| The app people download from Play | Play Console > App integrity > **App signing key certificate** |

The last one is easy to miss. Without it, sign-in works on your phone and fails for everyone who installs from Play.

## 4. Switch it on

1. In `dist/config.js`, set `googleBackupOn: true`.
2. Run `npm install`, then `npx cap sync android`, and build in Android Studio.
3. On a phone with Google Play, use a profile aged 18 or over and open **Settings > Backup and profiles > Continue with Google**.
4. Finish a level, tap **Save now**, reinstall the app, sign in again and choose **Use the Google backup**.

If the app says "Google backup is not ready in this version of the app", the package name or SHA-1 in step 3 does not match the build on the phone.

## 5. Play Console

- **Data safety:** the backup goes to the user's own Drive at their request. Read Google's current wording on user-started transfers before you answer, and mention the feature in the privacy policy (`dist/privacy.html`, section 9, already does).
- **Target audience:** the button is hidden for anyone under 18 or with no age, because Google Play does not allow child users to be offered Google sign-in.

## How it behaves

- It saves by itself about 45 seconds after progress, and when the learner leaves the app.
- If another phone saved since, or this phone has less progress than the backup, it stops and asks which one to keep.
- One profile per phone can be linked.
- Exam Pack purchases are not in the backup. They come back through Google Play.

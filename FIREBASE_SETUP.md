# Firebase Setup — going live

The admin panel runs in **demo mode** out of the box (seeded data, no login
credentials needed). Follow these steps when you're ready to connect a real
Firebase project so data persists and is secured.

> Time: ~15 minutes. You'll create a project, enable three services, copy two
> sets of keys into `.env.local`, create your admin login, and seed your data.

---

## 1. Create the Firebase project
1. Go to <https://console.firebase.google.com> → **Add project**.
2. Name it (e.g. `maison-levre`). Google Analytics is optional.

## 2. Enable the services
In the left sidebar of the console:
- **Build → Authentication → Get started → Email/Password → Enable.**
- **Build → Firestore Database → Create database** → *Production mode* → pick a region.
- **Build → Storage → Get started** → *Production mode*.

## 3. Get the Web config (client keys)
1. Project settings (gear icon) → **General** → scroll to **Your apps**.
2. Click the **Web** icon (`</>`), register an app (any nickname).
3. Copy the `firebaseConfig` values into `.env.local`:
   - `apiKey` → `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `authDomain` → `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `projectId` → `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `storageBucket` → `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `appId` → `NEXT_PUBLIC_FIREBASE_APP_ID`

## 4. Get the Admin config (server key)
1. Project settings → **Service accounts** → **Generate new private key** → downloads a JSON file.
2. From that JSON, copy into `.env.local`:
   - `project_id` → `FIREBASE_PROJECT_ID`
   - `client_email` → `FIREBASE_CLIENT_EMAIL`
   - `private_key` → `FIREBASE_PRIVATE_KEY` (keep the `\n` sequences, wrap the whole value in double quotes)
   - bucket name → `FIREBASE_STORAGE_BUCKET` (same as `storageBucket` above)

Start from `.env.example` — copy it to `.env.local` and fill in the blanks.

## 5. Create your admin user
Authentication → **Users → Add user** → enter your email + a password.
That's the login you'll use at `/admin/login` (the demo credentials no longer apply once Firebase is configured).

## 6. Seed your data
With `.env.local` filled in, restart the app and sign in at `/admin/login`, then
go to **Settings → Starter content → Import starter content**. This imports the
starter data (services, gallery, team, testimonials, promotions, settings) from
`data/salon-data.js` into Firestore so your panel and website start populated.
It only fills empty collections, so it never overwrites edits. Manage everything
from the admin afterwards.

## 7. Security rules (lock it down)
The API verifies your Firebase login server-side, but also tighten the rules so
the database/storage aren't world-writable.

**Firestore rules** (Firestore → Rules):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    // Public site may READ content; only signed-in admins may WRITE.
    match /{collection}/{doc} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```
**Storage rules** (Storage → Rules):
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /uploads/{file=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 8. Restart
```bash
npm run dev
```
The "Demo mode" badge disappears and you're live. 🎉

---

## Deploying to Firebase (App Hosting)
Next.js (App Router, SSR) is supported by **Firebase App Hosting**:
1. `npm i -g firebase-tools && firebase login`
2. In the console: **Build → App Hosting → Get started**, connect your GitHub repo.
3. Add the same environment variables in the App Hosting backend settings.
4. Every push to your chosen branch deploys automatically.

(You can alternatively deploy the whole app to Vercel and keep Firebase only as
the database/auth/storage backend — both work with this codebase.)

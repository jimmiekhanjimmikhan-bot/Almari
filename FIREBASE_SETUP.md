# Almari Firebase setup
This repository is configured for Firebase Realtime Database + Email/Password Authentication + FCM push delivery.

## Already added in code
- Firebase project web config and Realtime Database URL.
- Email/password sign-in and sign-up flow.
- Authenticated contact-message writes.
- User message thread data path: /messages/{userUid}/{messageId}.
- Device token path: /deviceTokens/{userUid}/{token}.
- Admin site update path: /siteUpdates/{updateId}.
- Realtime Database rules template: database.rules.json.
- Cloud Functions for message and site-update push delivery.
- Firebase Messaging service worker: /firebase-messaging-sw.js.

## Required one-time Firebase Console steps
1. Open Firebase Console > Authentication > Sign-in method and enable Email/Password.
2. Open Realtime Database > Rules, paste the complete contents of database.rules.json and Publish. Do not leave test mode / read:true / write:true enabled.
3. Open Project settings > Cloud Messaging > Web Push certificates. Generate a key pair, copy the public VAPID key into window.ALMARI_VAPID_KEY in style/js/firebase-config.js.
4. Deploy Cloud Functions from the repository's functions folder with Firebase CLI (Node 20): firebase deploy --only functions. A Blaze billing plan may be required for Cloud Functions and outbound messaging.
5. In Firebase Authentication, create the owner/admin account and copy its UID.
6. On a trusted computer with Firebase Admin credentials, run `GOOGLE_APPLICATION_CREDENTIALS=/secure/path/service-account.json node functions/set-admin.js YOUR_ADMIN_UID`. This grants the admin custom claim and adds the UID to /admins. Never upload the service-account JSON to GitHub or the website.
8. Deploy the site to HTTPS. Browser push requires HTTPS (localhost is allowed for development). Users must sign in and press Enable notifications.

## Data paths
- /users/{uid}
- /messages/{uid}/{messageId}
- /deviceTokens/{uid}/{token}
- /siteUpdates/{updateId}
- /products/{productId}
- /orders/{uid}/{orderId}
- /contactMessages/{messageId}
Admin writes to products, siteUpdates and other users' records require the Firebase custom claim admin=true.

## Important
The Firebase web API key is public project configuration, not a server secret. Never put service-account JSON or private keys in the website. Realtime Database Rules are the actual access control. Push notifications are sent by trusted Cloud Functions, not by exposing server credentials in browser code.

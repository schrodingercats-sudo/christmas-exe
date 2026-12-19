# Christmas.exe

A portrait-first Christmas gift for Epra. The teddy reveal, letter, sound effects, Polaroid PNG export, and private optional reply are kept in a single small frontend. The background video is silent, portrait, and loops. Browsers may require a tap before allowing audio.

## Deploy on Vercel

Import this repository as an **Other** project (no build command). Node 24 is specified in package.json. The /api endpoints require Vercel Functions; opening index.html locally only supports the gift experience and PNG download, not live replies.

1. Create a **private** Vercel Blob store on the free Hobby plan and connect it to this project (Production). Vercel injects BLOB_STORE_ID with OIDC or BLOB_READ_WRITE_TOKEN.
2. In project Settings → Environment Variables set a long, unique INBOX_ADMIN_PASSWORD as a Secret for Production. Do not commit it.
3. Redeploy after these changes.
4. Visit /admin on the production website and enter the admin password. The inbox lists messages explicitly sent by the visitor, with timestamps. The administrator can refresh or lock the inbox.
5. Verify the reply by sending a test note and checking it in the inbox. The message form reports a failure if the server or private storage is not configured; it never pretends an unsaved message was sent.

Private notes are stored as JSON objects under replies/ in the private Blob store. Only a server-side authenticated request can retrieve them. No page-view tracking, IP collection in application code, automatic transmission of drafts, or public note links. The administrator should delete test notes and remove personal notes when no longer needed. Keep the password private. Hosting provider limits and free-tier quotas still apply.

The note form is optional and the No button permits a genuine decline after playful movement.

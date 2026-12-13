# Next.js Shopping Store

This project uses Next.js App Router, React, Firebase Authentication and Firestore. Product and catalogue images are uploaded through a Multer API endpoint and saved under `public/uploads`.

## Requirements

- Node.js 20.9 or newer (recommended for the Next.js version in this project)
- npm
- Access to the Firebase project configured in `app/lib/firebase.jsx`

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

The project now includes Multer as a dependency. Run `npm install` after downloading this folder so npm synchronises `package.json` and `package-lock.json` and installs Multer.

## Production build

```bash
npm run build
npm start
```

## Image uploads (Multer)

- API endpoint: `POST /api/upload`
- The endpoint accepts image files only: JPG, PNG, WEBP, GIF and AVIF.
- Maximum file size: 8 MB per image; maximum 12 files per request.
- Upload folders: `products`, `categories`, `brands`, `collections`, and `admins`.
- The browser helper is `app/lib/uploadImage.js`.
- Files are stored in `public/uploads/<folder>/` and Firestore stores their public URL, for example `/uploads/products/<filename>.webp`.

The Firebase Storage SDK and its bucket configuration have been removed. Firebase Authentication and Firestore remain in use.

### Important deployment note

Multer in this project writes files to the local filesystem. This works on a local Node.js server and on a server/VPS with a persistent writable disk. Serverless platforms such as Vercel do not provide durable local file storage: uploaded files may disappear after an instance restart and local writes are not shared between instances. If you deploy there, host this Next.js app on a persistent Node.js server or change the Multer storage destination to a persistent mounted disk. Do not assume `public/uploads` is durable on a serverless host.

## Firebase

The existing Firebase Authentication and Firestore project configuration is retained in `app/lib/firebase.jsx`. Make sure:

1. Email/password and Google providers are enabled in Firebase Authentication if you use both login methods.
2. The authorized domains include your local and production domains.
3. Firestore security rules permit the intended authenticated user profile, cart, favorites, orders and contact-message operations, and restrict admin collections to administrators.
4. Admin documents in the `admins` collection contain the signed-in administrator's email in the `email` field.

## Pages included

- Store home, category, collection and product details
- Product search, About and Contact
- Login, Sign up and Forgot Password
- Cart, Favorites, Checkout (no payment gateway or payment selection), Account and order history
- Admin dashboard, products, categories, brands, collections, admins, orders, customers and reviews

## ZIP the project without generated or secret files (PowerShell)

Run this from inside the project folder:

```powershell
Get-ChildItem -Force |
Where-Object {
  $_.Name -notin @("node_modules", ".next", ".git", ".env") -and
  $_.Name -notlike ".env*"
} |
Compress-Archive -DestinationPath "..\my-project.zip" -CompressionLevel Optimal -Force
```

### Upload endpoint security

The Multer route enforces image MIME types and upload limits. Before exposing the admin upload endpoint to the public internet, add Firebase ID-token verification and an admin-role check to `pages/api/upload.js`; the client-side admin UI alone is not an authorization boundary.

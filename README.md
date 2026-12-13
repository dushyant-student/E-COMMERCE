<<<<<<< HEAD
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
=======
# E-commerce


# 🛒 E-Commerce Shopping Website

A modern and responsive E-Commerce Shopping Website built using **Next.js, React, Firebase, and Tailwind CSS**. Users can browse products, search items, manage their shopping cart, and place orders through a simple and user-friendly interface.

## 🚀 Features

- **User Authentication** – Secure user login and registration.
- **Product Listing** – Browse available products.
- **Product Search** – Search products without login.
- **Product Categories** – Explore products by category.
- **Shopping Cart** – Add and manage products in the cart.
- **Order Management** – Place orders and view booking history.
- **User Dashboard** – Manage user account and orders.
- **Admin Dashboard** – Manage products, categories, and orders.
- **Responsive Design** – Works on desktop, tablet, and mobile devices.
- **Firebase Integration** – Store and retrieve application data using Firestore.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend Framework |
| React.js | UI Development |
| JavaScript | Application Logic |
| Tailwind CSS | Styling |
| Firebase Authentication | User Authentication |
| Firebase Firestore | Database |
| React Hot Toast | Notifications |
| Lucide React | Icons |

## 📂 Project Structure

```text
ecommerce-project/
│
├── app/
│   ├── components/
│   ├── lib/
│   │   └── firebase/
│   ├── admin/
│   ├── account/
│   ├── products/
│   ├── search/
│   ├── cart/
│   └── layout.jsx
│
├── context/
│   └── AuthContext.jsx
│
├── public/
│
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open Project

```bash
cd ecommerce-project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory.

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

Add your actual Firebase project credentials.

### 5. Run Development Server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

## 🔥 Firebase Configuration

1. Create a Firebase project.
2. Enable Firebase Authentication.
3. Create a Cloud Firestore database.
4. Configure your Firebase credentials.
5. Set appropriate Firestore security rules.

## 🌐 Deployment

The application can be deployed using **Vercel**.

1. Push your project to GitHub.
2. Import the repository into Vercel.
3. Add environment variables.
4. Deploy your application.

## 📸 Screenshots

Add your project screenshots here.

```text
screenshots/
├── home.png
├── products.png
├── search.png
├── cart.png
├── orders.png
└── admin-dashboard.png
```

## 👨‍💻 Author

**Dushyant**

GitHub: [Your GitHub Profile](https://github.com/)

## 📄 License

This project is created for learning and educational purposes.

---

⭐ If you like this project, consider giving it a star on GitHub!
>>>>>>> cfce157ca47ec90f387e76c57f52f275a3a3a12f

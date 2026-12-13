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

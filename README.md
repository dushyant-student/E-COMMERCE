# 🛒 E-Commerce Website

This is a full-stack E-Commerce website built using Next.js, React, Firebase, and Tailwind CSS.

Users can browse different products, search for products, add items to their cart, and place orders. The website also has an admin dashboard where the admin can manage products, categories, and customer orders.

## ✨ Features

### 👤 User Features

- **User Registration & Login:** Users can create an account and log in.
- **Browse Products:** View all available products on the website.
- **Search Products:** Search for products by name or description. No login required.
- **Product Categories:** Browse products based on different categories.
- **Shopping Cart:** Add products to the cart and manage cart items.
- **Place Orders:** Users can place orders for their selected products.
- **My Orders:** View previously placed orders and their details.
- **My Account:** Manage user account information.

### 🔐 Admin Features

- **Admin Dashboard:** View and manage website data.
- **Product Management:** Add, edit, and delete products.
- **Category Management:** Create and manage product categories.
- **Order Management:** View customer orders and update order status.
- **Manage Products:** Upload product details, descriptions, prices, and images.

## 🛠️ Technologies Used

| Technology | Usage |
|---|---|
| Next.js | Website development |
| React.js | Building user interfaces |
| JavaScript | Application functionality |
| Tailwind CSS | Website styling |
| Firebase Authentication | User login and registration |
| Firebase Firestore | Storing products, users, and orders |
| React Hot Toast | Showing notifications |
| Lucide React | Icons |

## 📁 Project Structure

```text
E-commerce/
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

## ⚙️ Installation and Setup

Follow these steps to run the project on your computer.

### 1. Clone the Repository

```bash
git clone https://github.com/dushyant-student/E-commerce.git
```

### 2. Open the Project Folder

```bash
cd E-commerce
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Setup Firebase

- Go to the Firebase Console.
- Create a new Firebase project.
- Enable Firebase Authentication.
- Create a Firestore Database.
- Get your Firebase configuration details.

### 5. Add Environment Variables

Create a `.env.local` file in the root directory.

Add your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

Replace these values with your actual Firebase credentials.

### 6. Run the Development Server

```bash
npm run dev
```

Open your browser and visit:

http://localhost:3000

## 📸 Screenshots

You can add your website screenshots here to show how the project looks.

- Home Page
- Product Listing Page
- Product Search Page
- Shopping Cart
- My Orders Page
- Admin Dashboard

## 🌐 Deployment

This project can be deployed using Vercel.

1. Push your code to GitHub.
2. Open Vercel.
3. Import your GitHub repository.
4. Add your environment variables.
5. Click Deploy.

## 👨‍💻 Author

**Dushyant**

GitHub: https://github.com/dushyant-student

## 📄 License

This project is created for learning and practice purposes.

Feel free to explore the code and learn from it!

---

⭐ If you like this project, don't forget to give it a star!

# Kisan Kart

Kisan Kart is a full-stack e-commerce web application built with Node.js, Express, and MongoDB. It serves as an online marketplace for agricultural products, connecting farmers (kisans) and sellers with buyers.

## Features

- **User Authentication:** Secure user registration and login with local authentication (email/password) and Google OAuth.
- **Product Management:**
  - Browse products by category.
  - Search for products by name.
  - View detailed product information.
- **Shopping Cart:** Add products to a shopping cart for purchase.
- **Admin Panel:**
  - Add, update, and delete products.
  - Manage seller information.
- **Seller Functionality:** Allows users to register as sellers and manage their products.
- **Krishi Section:** Provides agricultural-related information and resources.

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Templating Engine:** Handlebars.js (hbs)
- **Authentication:** Passport.js 
- **Styling:** CSS

## Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/Kisan-Kart.git
    ```
2.  Navigate to the project directory:
    ```bash
    cd Kisan-Kart
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```
4.  Create a `.env` file in the root directory and add the following environment variables:
    ```
    API_KEY=<Your_Google_Generative_AI_API_Key>
    ```
5.  Make sure you have MongoDB installed and running on your local machine.

## Usage

To start the application, run the following command:

```bash
npm start
```

The application will be available at `http://localhost:3000`.

## Folder Structure

```
.
├── authentication
│   └── passport.js
├── controllers
│   ├── admin.js
│   ├── home.js
│   ├── krishi.js
│   └── user.js
├── data
├── middleware
│   ├── isadmin.js
│   └── isloggedin.js
├── models
│   ├── cart.js
│   ├── google_user.js
│   ├── kisan.js
│   ├── products.js
│   └── seller.js
├── public
│   ├── css
│   ├── images
│   └── js
├── routes
│   ├── admin.js
│   ├── home.js
│   ├── krishi.js
│   └── user.js
├── utils
│   └── sortcategory.js
├── views
│   ├── admin
│   ├── partials
│   └── users
├── .gitignore
├── app.js
├── package.json
└── README.md
```
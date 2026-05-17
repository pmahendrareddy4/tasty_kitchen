# Tasty Kitchens

Tasty Kitchens is a premium, modern, and fully responsive food ordering web application built using React.js. 

## Features

- **Authentication:** Secure login flow utilizing JWT stored in cookies. Protected routes ensure that unauthorized users are redirected to the login page.
- **Home Page:** Features a responsive navbar, dynamic React Slick carousel for offers, and a paginated list of restaurants with search and sorting capabilities.
- **Restaurant Details:** View in-depth details of a restaurant, including a beautiful banner and a grid of available food items.
- **Cart Management:** Add items to the cart, increment/decrement quantities, and compute total costs. The cart is persisted using Context API and `localStorage`.
- **Premium UI:** Custom vanilla CSS styles mimicking modern aesthetics (e.g., glassmorphism, responsive grid layouts, micro-animations) while remaining 100% responsive across devices.

## Tech Stack

- **Framework:** React.js (Vite)
- **Styling:** Vanilla CSS3
- **Routing:** React Router DOM
- **State Management:** Context API & localStorage
- **Authentication:** js-cookie
- **UI Components:** react-icons, react-loader-spinner, react-slick, slick-carousel

## Installation Instructions

1. **Clone the repository:**
   \`\`\`bash
   git clone <repository_url>
   cd tasty-kitchens
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Start the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Build for production:**
   \`\`\`bash
   npm run build
   \`\`\`
   The project is optimized and ready for deployment on Vercel, Netlify, or any static hosting platform.

## Test Credentials

To test the application, you can use the following credentials on the login page:
- **Username:** rahul
- **Password:** rahul@2021
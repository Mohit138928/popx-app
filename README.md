# PopX React Mobile Application

A responsive mobile-first application built with React, Vite, and Tailwind CSS. This application features user authentication flows including welcome, login, registration screens, and an account settings page.

## 📱 Features

- **Mobile-optimized UI**: Built specifically for mobile with a viewport size of 375 x 812px
- **Modern UI Components**: Custom styled inputs with floating labels, buttons, and form elements
- **Responsive Design**: Elegant layouts that adapt to different device sizes
- **Navigation Flow**: Complete user journey from welcome screen to account settings
- **Custom Styling**: Tailored design system with custom colors and typography

## 🖥️ Screenshots

The application consists of four main screens:

1. **Welcome Screen**: Introduction screen with options to create an account or login
2. **Login Screen**: User authentication with email and password
3. **Registration Screen**: New user registration with form validation
4. **Account Settings Screen**: User profile management with dotted line separators

## 🛠️ Tech Stack

- **Frontend Framework**: [React](https://reactjs.org/) with JSX
- **Build Tool**: [Vite](https://vitejs.dev/)
- **CSS Framework**: [Tailwind CSS](https://tailwindcss.com/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Font Family**: Rubik

## 🎨 Color Palette

- Background: `#F7F8F9`
- Primary Purple: `#6C25FF`
- Light Purple: `#6C25FF4B`
- Text: `#1D2226`

## 📋 Pages

### 1. Welcome Page
- Entry point for users
- Features:
  - Welcome message
  - "Create Account" button (Purple background with white text)
  - "Already Registered? Login" button (Light purple background)

### 2. Login Page
- User authentication
- Features:
  - Email input with floating label
  - Password input with floating label
  - Login button

### 3. Registration Page
- New user account creation
- Features:
  - Full name input with floating label
  - Phone number input with floating label
  - Email address input with floating label
  - Password input with floating label
  - Company name input with floating label
  - Agency selection radio buttons
  - Create Account button

### 4. Account Settings Page
- User profile management
- Features:
  - Profile picture with camera icon
  - User name and email display
  - Content sections separated by dotted lines
  - Clean white header with shadow

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd popx-app
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## 📐 Project Structure

```
popx-app/
├── public/
│   └── images/
├── src/
│   ├── pages/
│   │   ├── WelcomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── AccountPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── README.md
```

## ⚙️ Configuration

### Tailwind CSS

The project uses a custom Tailwind configuration with extended theme options for colors and fonts:

```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "popx-bg": "#F7F8F9",
        "popx-purple": "#6C25FF",
        "popx-purple-light": "#6C25FF4B",
        "popx-text": "#1D2226",
      },
      fontFamily: {
        rubik: ["Rubik", "sans-serif"],
      },
    },
  },
  plugins: [],
};
```

## 🧪 Development Notes

- The application is set to a fixed viewport size of 375x812px to match mobile device dimensions
- Form inputs feature floating labels that sit on the input border
- Custom purple accent colors are used throughout the UI
- The Rubik font family is imported from Google Fonts
- Dotted lines in the Account Settings page provide visual separation of content

## 📝 License

[MIT License](LICENSE)

---

Made with ❤️ using React + Vite + Tailwind CSS

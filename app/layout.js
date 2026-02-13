// import SplashCursor from './Animation/SplashCursor.jsx'
"use client";
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import "./globals.css"; // Tailwind styles

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}

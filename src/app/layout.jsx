import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

import Toast from "@/components/Toast";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/Provider/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "LearnHub - Expert-Led Courses",
  description: "Transform Your Future with Expert-Led Courses",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} font-sans text-base-content bg-base-100 selection:bg-primary/20 selection:text-primary min-h-screen flex flex-col transition-colors duration-300`}
      >
        <ThemeProvider>
          <AuthProvider>
            <AppProvider>
              <Toast />
              <Navbar />
              <main className="grow pt-24 min-h-screen">{children}</main>
              <Footer />
            </AppProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}


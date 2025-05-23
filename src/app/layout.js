"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import { Header } from "@/components/index";
import GlobalContext from "@/Context/globalContext";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
);

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    // <html lang="en">
    //   <body className={`${geistSans.variable} ${geistMono.variable}`}>
    //     <GlobalContext>
    //       <Header />
    //       <ToastContainer position="top-right" autoClose={1000} />
    //       <main>{children}</main>
    //     </GlobalContext>
    //   </body>
    // </html>

    //stripe
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Elements stripe={stripePromise}>
          <GlobalContext>
            <Header />
            <ToastContainer position="top-right" autoClose={1000} />
            <main>{children}</main>
          </GlobalContext>
        </Elements>
      </body>
    </html>
  );
}

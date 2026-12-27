import "./globals.css";
import React, { ReactNode } from "react";
import type { Metadata } from "next";
import { inter as syne } from "../fonts/inter";

export const metadata: Metadata = {
    title: "Sai Rishik Reddy Yadavalli | Data Science & Software Portfolio",
    description: "Computer Science graduate exploring data science, generative AI, and software development.",
    icons: {
        icon: "/your/favicon.ico",
    },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body className={`${syne.className} scroll-smooth scrollbar-none scrollbar-track-[#0E1016] scrollbar-thumb-[#212531] bg-[#0E1016] text-white`}>
                {children}
            </body>
        </html>
    );
}

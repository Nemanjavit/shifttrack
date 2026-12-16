import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SideBar from "./components/Sidebar";
import Header from "./components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShiftTrack",
  description:
    "App created so that interpreters can track how many hours have they worked.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full  antialiased`}
    >
      <body className="h-full flex flex-row">
        <SideBar />

        <main className="flex flex-col grow">
          <Header />
          <div className="flex flex-col flex-1 bg-surface p-6">{children}</div>
        </main>
      </body>
    </html>
  );
}

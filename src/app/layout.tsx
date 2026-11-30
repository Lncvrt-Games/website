"use client";

import { Lexend, Roboto } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

const lexend = Lexend({
  subsets: ["latin"],
});

const roboto = Roboto({
  subsets: ["latin"],
});

function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const params = useSearchParams();

  return (
    <html
      lang="en"
      className={
        params.get("launcher")
          ? roboto.className + " text-white"
          : lexend.className + " text-[rgb(200,200,250)]"
      }
    >
      <head>
        <link
          rel="icon"
          type="image/png"
          href="https://cdn.lncvrt.xyz/pfp-round.png"
        />
      </head>
      <body className={(params.get("theme") ?? "blue") + "-theme"}>
        {children}
      </body>
    </html>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense
      fallback={
        <html lang="en" className={lexend.className}>
          <head>
            <link
              rel="icon"
              type="image/png"
              href="https://cdn.lncvrt.xyz/pfp-round.png"
            />
          </head>
          <body className="blue-theme">
            <p className="px-8 -mt-2 -mb-2 text-center">Loading...</p>
          </body>
        </html>
      }
    >
      <Layout>{children}</Layout>
    </Suspense>
  );
}

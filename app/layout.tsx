import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Endless Runner - Gioco Infinito",
  description: "Un emozionante endless runner game. Salta gli ostacoli e corri verso l'infinito attraverso diversi ambienti!",
  keywords: ["endless runner", "game", "gioco", "browser game", "mobile game"],
  authors: [{ name: "Your Name" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  themeColor: "#0a0a0a",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        {/* 
          Google AdSense Integration (quando pronto):
          Decommentare e sostituire con il tuo publisher ID
          
          <script 
            async 
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
            crossOrigin="anonymous"
          />
        */}
        
        {/* Preconnect per performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}



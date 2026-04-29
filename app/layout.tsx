import "./globals.css";
import { ThemeProvider } from "./shared/ThemeProvider";
import { LanguageProvider } from "./shared/LanguageProvider";
import Navbar from "../components/sections/Navbar"; // Navbar alohida fayldan kelishi kerak
import Footer from "../components/sections/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
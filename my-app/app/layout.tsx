import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Employee Manager",
  description: "Manage your company employees",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <a href="/">👥 Employee Manager</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>Employee Manager &copy; {new Date().getFullYear()}</p>
        </footer>
      </body>
    </html>
  );
}
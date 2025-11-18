import "./globals.css";
import Context from "@/context/Context";

export const metadata = {
  title: "Todos",
  description: "A modern To-Do List AI-Powered web application built with Next.js & Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Context>{children}</Context>
      </body>
    </html>
  );
}

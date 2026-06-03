import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Elite Football Academy",
  description: "Professional Football Training Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">

      <body>

        <Navbar />

        {children}

      </body>

    </html>
  );
}
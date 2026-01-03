import "./globals.css";

export const metadata = {
  title: "Discover Our Products",
  description: "Product Listing Page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

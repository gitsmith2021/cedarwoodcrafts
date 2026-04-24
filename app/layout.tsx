import type { Metadata } from "next";
import "../styles/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Cedar Wooden Crafts | Transforms house to home",
  description:
    "Cedar Wooden Crafts enhances living spaces with beautifully designed wooden creations—picture frames, décor, and more—crafted to turn your house into a warm, inviting home.",
  keywords: ["Cedar Wooden Crafts", "wooden crafts", "picture frames", "home decor", "wooden utilities"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

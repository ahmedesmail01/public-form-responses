import type { Metadata } from "next";
import Providers from "./providers";
import "antd/dist/reset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Form Responses",
  description: "Demo of TanStack Table + Ant Design",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

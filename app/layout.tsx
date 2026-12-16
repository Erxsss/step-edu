import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppSidebar } from "./_components/sidebar/page";
import { AuthProvider } from "@/providers/AuthProviders";
import { getCurrentUser } from "@/lib/current-user";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Step Education",
  description: "Your student operating system",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser(); // creates the row if it's missing
  console.log("USER:", user);

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col md:flex-row">
        <AuthProvider
          user={
            user && {
              id: user.id,
              email: user.email,
              displayName: user.displayName,
            }
          }
        >
          <AppSidebar
            user={{ name: user?.displayName ?? "Guest", email: user?.email }}
          />
          <main className="min-w-0 flex-1 pb-20 md:pb-0">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}

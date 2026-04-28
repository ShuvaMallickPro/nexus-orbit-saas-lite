import type { Metadata } from "next";
import { ThemeProvider } from "@/theme";
import { geistSans, geistMono } from "@/lib/font";
import { SettingsProvider } from "@/providers/SettingsProvider";
import { AuthProvider } from "@/providers/AuthProvider";
import { appConfig } from "@/config";
import { AppShellExtras } from "@/components/app-shell-extras";

export const metadata: Metadata = {
  title: appConfig.appName,
  description: appConfig.appDescription
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
        <AuthProvider>
          <SettingsProvider>
            <ThemeProvider>{children}</ThemeProvider>
          </SettingsProvider>
        </AuthProvider>

        <AppShellExtras />
      </body>
    </html>
  );
}

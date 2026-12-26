import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { pageMetadata } from "./metadata";

const siteUrl = "https://vrvlog.fun/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "VR Vlog",
  ...pageMetadata("/", "VR Vlog公式｜アバターで実写Vlogを撮るスマホアプリとVRChat版",
    "VR Vlogは、アバターと一緒に動画を撮って編集できるアプリです。現実の風景とVRMアバターを撮るならiPhone・Android版、VRChatのワールドで録画するならWindows版を選べます。"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#13191c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head><link rel="stylesheet" href="/app-download.css" /></head>
      <body>{children}<Script src="/localize.js" strategy="afterInteractive" />
        <Script type="module" src="/app-download.mjs" strategy="afterInteractive" />
        <Script src="/site-measurement.js" referrerPolicy="no-referrer" strategy="afterInteractive" /></body>
    </html>
  );
}

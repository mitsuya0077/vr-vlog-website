import type { Metadata } from "next";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, "https://vrvlog.fun/");
  const images = ["https://vrvlog.fun/images/vr-vlog-social-20261113-v2.png"];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "VR Vlog", locale: "ja_JP", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

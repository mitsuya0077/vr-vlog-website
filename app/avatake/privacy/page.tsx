import type { Metadata } from "next";
import { Subpage } from "../../components/SiteChrome";
import { AvatakeLegalDocument } from "../../components/LegalDocument";
import avatakeLegal from "../../../data/avatake-legal-documents.json";

const { title } = avatakeLegal.privacy;

const description = "Windows向けアプリ「AvaTake」のプライバシーポリシー。";
const url = "https://vrvlog.fun/avatake/privacy/";

export const metadata: Metadata = {
  title: `${title} | VR Vlog`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "VR Vlog", locale: "ja_JP", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return <Subpage title={title} product="avatake"><AvatakeLegalDocument kind="privacy" /></Subpage>;
}

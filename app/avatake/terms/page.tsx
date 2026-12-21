import type { Metadata } from "next";
import { Subpage } from "../../components/SiteChrome";
import { AvatakeLegalDocument } from "../../components/LegalDocument";
import avatakeLegal from "../../../data/avatake-legal-documents.json";

const { title } = avatakeLegal.terms;

const description = "Windows向けアプリ「AvaTake」の利用規約。";
const url = "https://vrvlog.fun/avatake/terms/";

export const metadata: Metadata = {
  title: `${title} | VR Vlog`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "VR Vlog", locale: "ja_JP", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return <Subpage title={title} product="avatake"><AvatakeLegalDocument kind="terms" /></Subpage>;
}

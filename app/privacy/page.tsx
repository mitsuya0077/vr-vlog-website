import { pageMetadata } from "../metadata";
import { Subpage } from "../components/SiteChrome";
import { LegalDocument } from "../components/LegalDocument";

export const metadata = pageMetadata(
  "/privacy/",
  "プライバシーポリシー | VR Vlog",
  "スマホ版VR Vlogの撮影データ、顔トラッキング、アカウント情報と公式サイトのアクセス解析に関する方針です。",
);

export default function Page() {
  return <Subpage title="プライバシーポリシー"><LegalDocument kind="privacy" /></Subpage>;
}

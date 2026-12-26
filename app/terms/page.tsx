import { pageMetadata } from "../metadata";
import { Subpage } from "../components/SiteChrome";
import { LegalDocument } from "../components/LegalDocument";

export const metadata = pageMetadata(
  "/terms/",
  "利用規約 | VR Vlog",
  "スマホ版VR Vlogの利用規約。無料機能、VR Vlog Proの提供条件、アバターと撮影データの取り扱いを確認できます。",
);

export default function Page() {
  return <Subpage title="利用規約"><LegalDocument kind="terms" /></Subpage>;
}

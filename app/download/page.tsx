import { pageMetadata } from "../metadata";
import { Subpage } from "../components/SiteChrome";

export const metadata = pageMetadata(
  "/download/",
  "VR Vlogをダウンロード｜iPhone・Android版",
  "アバターで実写Vlogを撮れるVR Vlogの公式ダウンロードページ。iPhoneはApp Store、AndroidはGoogle Playから入手できます。",
);

export default function Download() {
  return <Subpage title="スマホでダウンロード">
    <section className="app-download-page" data-app-download-page>
      <p>アバターで実写Vlogを撮れるVR Vlogの公式ダウンロードページ。iPhoneはApp Store、AndroidはGoogle Playから入手できます。</p>
      <div className="app-download-stores">
        <a href="https://apps.apple.com/jp/app/vr-vlog/id6789953414">App Store ↗</a>
        <a href="https://play.google.com/store/apps/details?id=com.mitsuya0077.facemaskvtuber">Google Play ↗</a>
      </div>
      <img className="app-download-qr" src="/images/app-download-qr.svg" width={168} height={168}
        alt="VR Vlogのダウンロード案内を開くQRコード" />
      <p>PCでご覧の場合は、スマホのカメラでQRコードを読み取ってください。</p>
      <p><a className="text-link" href="/support/#requirements">対応環境を確認する →</a></p>
      <p><a className="text-link" href="/mobile/">スマホ版の機能と使い方 →</a></p>
    </section>
  </Subpage>;
}

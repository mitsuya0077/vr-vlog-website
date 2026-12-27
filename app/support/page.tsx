import { pageMetadata } from "../metadata";
import { Subpage } from "../components/SiteChrome";
import { freeAccessParagraphs, siteHref } from "../site";
import legal from "../../public/legal-documents.json";
export const metadata = pageMetadata(
  "/support/",
  "VR Vlogの使い方・対応機種・料金とよくある質問",
  "スマホ版VR Vlogの対応機種と無料で使える機能、VRMアバターの読み込み、顔トラッキング、AndroidのAR配置について回答します。",
);
export default function Support() {
  return <Subpage title="対応環境・サポート">
    <section className="document-section" id="requirements"><h2>ダウンロード・対応環境</h2>
      <div className="support-downloads">
        <div className="support-download-platform"><h3>iOS版</h3><p>iOS 17以降の対応iPhone</p><a className="support-store-badge" href="https://apps.apple.com/jp/app/vr-vlog/id6789953414" aria-label="App StoreでVR Vlogをダウンロード"><img src={siteHref("/images/app-store-badge-ja.svg")} alt="App Storeからダウンロード" width={109} height={40} /><span className="localized-store-link">App Storeからダウンロード</span></a></div>
        <div className="support-download-platform"><h3>Android版</h3><p>Android 10以降</p><a className="support-store-badge" href="https://play.google.com/store/apps/details?id=com.mitsuya0077.facemaskvtuber" aria-label="Google PlayでVR Vlogをダウンロード"><img src={siteHref("/images/google-play-badge-ja.png")} alt="Google Playで手に入れよう" width={270} height={80} /><span className="localized-store-link">Google Playで手に入れよう</span></a><p className="support-ar-note">AR配置には、ARCore対応端末とGoogle Play開発者サービス（AR）が必要です。{" "}<a className="text-link" href="https://developers.google.com/ar/devices?hl=ja#google_play">ARCore対応端末一覧（Google公式）</a>{" "}をご確認ください。</p></div>
      </div>
      <p>対応端末・必要なOS・インストール可否は、各ストアでご確認ください。</p>
    </section>
    <section className="document-section" id="faq"><h2>よくある質問</h2><div className="faq-list">
      <details id="getting-started">
        <summary>自分のアバターやPCがなくても撮れますか？</summary>
        <p>はい。スマホ版VR Vlogの初期アバターで撮影できます。通常の撮影・編集にログインは必要ありません。</p>
        <p><a className="text-link" href={siteHref("/mobile/#samples")}>撮影例を見る</a></p>
      </details>
      <details id="pricing">
        <summary>無料で使えますか？</summary>
        {freeAccessParagraphs.map(text => <p key={text}>{text}</p>)}
        <p><a className="text-link" href={siteHref("/commerce/")}>特定商取引法に基づく表記</a></p>
        <p><a className="text-link" href={siteHref("/terms/")}>利用規約 第2項（料金・対象機能）</a></p>
      </details>
      <details id="face-tracking">
        <summary>顔出しせずにVlogを撮れますか？</summary>
        <p>自分の顔の向きや表情をアバターに反映して撮影できます。顔の追跡が外れると、実際の顔や背景が映ることがあります。共有前に映像と音声をご確認ください。</p>
      </details>
      <details id="android-tracking">
        <summary>Androidでアバターの表情が動かないときは？</summary>
        <p>設定の「フェイストラッキングのデータ利用」をご確認ください。Androidでは、MediaPipeの利用に同意しなくても撮影できますが、顔の動きはアバターに反映されません。</p>
        <p><a className="text-link" href={siteHref("/privacy/")}>プライバシーポリシー</a></p>
      </details>
      <details id="video-and-log">
        <summary>「動画」と「ログ」の違いは？</summary>
        <p>「動画」はひとつの場面を続けて撮りたいときに使います。「ログ」は1回2秒の短い動画で、最大30本をつないで最長60秒のVlogにまとめられます。</p>
      </details>
      <details id="avatars">
        <summary>どんなアバターを使えますか？</summary>
        <p>iOS版・Android版ともに、端末に保存したVRM 0.x / 1.0のファイルや、VRoid Hubに自分が登録したモデルを読み込めます。</p>
        <p>lilToonのモデルは、エクスポーターでVRMに書き出してから読み込みます。導入方法は、{" "}<a className="text-link" href={siteHref("/exporter/")}>エクスポーター導入ページ</a>{" "}をご確認ください。</p>
      </details>
      <details id="transfer">
        <summary>Unityのアバターをスマホに送るには？</summary>
        <p>PCのUnityにVR Vlog Avatar Exporterを導入し、「VR Vlog」から「アプリに転送（かんたん）」を選びます。表示されたQRコードをスマホで読み取り、アプリでアバターを受け取ります。</p>
        <p><a className="text-link" href={siteHref("/guide/")}>VR Vlog アバター導入ガイド</a></p>
      </details>
    </div></section>
    <section className="document-section" id="contact">
      <h2>お問い合わせ</h2>
      <p>スマートフォン版VR Vlogに関するお問い合わせは、VR Vlog株式会社が受け付けます。アプリを起動できない場合もご連絡いただけます。</p>
      <p>メールは担当者の個人用Gmail（米国）にも自動転送・保存されます。<a className="text-link" href={siteHref("/privacy/#overseas")}>プライバシーポリシー第9項の転送先と保護措置</a>を確認し、この取扱いに同意する場合に送信してください。</p>
      <p><a className="text-link" href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a></p>
      <p>不具合やご要望は「設定」→「フィードバックを送る」からも送信できます。内容は米国のDiscordを通じて届きます。返信が必要な場合は返信先を記入してください。</p>
      <p>パスワード、認証コード、決済情報は送らないでください。</p>
      <p><a className="text-link" href={siteHref("/privacy/#account-deletion")}>アカウントの削除を依頼する</a></p>
    </section>
  </Subpage>;
}

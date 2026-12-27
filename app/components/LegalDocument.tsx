import legal from "../../public/legal-documents.json";
import vrchatLegal from "../../data/vrchat-legal-documents.json";
import { AnalyticsSettings } from "./AnalyticsSettings";

// ASCII URL characters only, so a full-width "）" or Japanese text right after a URL is not linked.
const contactPattern = /(https:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'*+,;=%]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

export function LegalParagraph({ text }: { text: string }) {
  return <p>
    {text.split(contactPattern).map((part, index) => {
      if (index % 2 === 0) return part;
      if (part.startsWith("https://")) return <a className="text-link" key={index} href={part}>{part}</a>;
      // The CDN decodes email addresses into their own text nodes before hydration.
      return <span key={index}>{part}</span>;
    })}
  </p>;
}

export function LegalDocument({ kind }: { kind: "terms" | "privacy" }) {
  const document = legal[kind];
  return <article className="legal-document" aria-label={document.title}>
    <p className="privacy-updated">{kind === "privacy" ? legal.privacy.revisionLabel : legal.revisionLabel}</p>
    {document.sections.map(section => <section className="document-section" key={section.heading}
      id={kind === "privacy" && section.heading === "9. 第三者への提供・国外での取扱い" ? "overseas" : undefined}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph, index) => <LegalParagraph key={index} text={paragraph} />)}
      {kind === "privacy" && section.heading === "12. 公式サイトの閲覧"
        ? <AnalyticsSettings /> : null}
      {kind === "privacy" && section.heading === "14. 改定とお問い合わせ"
        ? <div id="account-deletion">
          <h3>VR Vlogのアカウント削除</h3>
          <p>アプリを使えない場合もメールで削除の依頼を受け付けます。対象の特定と本人確認の後、VR Vlogのアカウントと名前・アイコンを削除します。</p>
          <p>パスワードや認証コードを送る必要はありません。</p>
          <p>削除依頼も担当者の個人用Gmail（米国）に自動転送されます。<a className="text-link" href="#overseas">第9項の転送先と保護措置</a>を確認し、この取扱いに同意する場合に送信してください。</p>
          <p><a className="text-link" href={`mailto:${legal.contactEmail}?subject=VR%20Vlog%E3%81%AE%E3%82%A2%E3%82%AB%E3%82%A6%E3%83%B3%E3%83%88%E5%89%8A%E9%99%A4%E4%BE%9D%E9%A0%BC`}>アカウント削除をメールで依頼</a></p>
        </div> : null}
    </section>)}
  </article>;
}

export function VrchatLegalDocument({ kind }: { kind: "terms" | "privacy" }) {
  const document = vrchatLegal[kind];
  return <article className="legal-document" aria-label={document.title}>
    <p className="privacy-updated">{document.revisionLabel}</p>
    <div className="legal-intro">{document.intro.map((paragraph, index) => <LegalParagraph key={index} text={paragraph} />)}</div>
    {document.sections.map(section => <section className="document-section" key={section.heading}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph, index) => <LegalParagraph key={index} text={paragraph} />)}
    </section>)}
  </article>;
}

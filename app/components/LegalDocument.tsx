import legal from "../../public/legal-documents.json";
import vrchatLegal from "../../data/vrchat-legal-documents.json";
import avatakeLegal from "../../data/avatake-legal-documents.json";
import { AnalyticsSettings } from "./AnalyticsSettings";

// ASCII URL characters only, so a full-width "）" or Japanese text right after a URL is not linked.
const contactPattern = /(https:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'*+,;=%]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

function LegalParagraph({ text }: { text: string }) {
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
    {document.sections.map(section => <section className="document-section" key={section.heading}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph, index) => <LegalParagraph key={index} text={paragraph} />)}
      {kind === "privacy" && section.heading === "12. 公式サイトの閲覧"
        ? <AnalyticsSettings /> : null}
      {kind === "privacy" && section.heading === "14. 改定とお問い合わせ"
        ? <div id="account-deletion">
          <h3>VR Vlogのアカウント削除</h3>
          <p>アプリを使えない場合もメールで削除の依頼を受け付けます。対象の特定と本人確認の後、VR Vlogのアカウントと名前・アイコンを削除します。</p>
          <p>パスワードや認証コードを送る必要はありません。</p>
          <p>宛先は運営者の個人のGmailです。Gmailは米国のGoogle LLCのサービスです。上の第9項をご確認のうえ、同意いただける場合にご送信ください。</p>
          <p><a className="text-link" href="mailto:mouri0077@gmail.com?subject=VR%20Vlog%E3%81%AE%E3%82%A2%E3%82%AB%E3%82%A6%E3%83%B3%E3%83%88%E5%89%8A%E9%99%A4%E4%BE%9D%E9%A0%BC">アカウント削除をメールで依頼</a></p>
        </div> : null}
    </section>)}
  </article>;
}

type ProductLegal = { title: string; revisionLabel: string; intro: string[]; sections: { heading: string; paragraphs: string[] }[] };

export function VrchatLegalDocument({ kind }: { kind: "terms" | "privacy" }) {
  return <ProductLegalDocument document={vrchatLegal[kind]} />;
}

export function AvatakeLegalDocument({ kind }: { kind: "terms" | "privacy" }) {
  return <ProductLegalDocument document={avatakeLegal[kind]} />;
}

function ProductLegalDocument({ document }: { document: ProductLegal }) {
  return <article className="legal-document" aria-label={document.title}>
    <p className="privacy-updated">{document.revisionLabel}</p>
    {document.intro.length > 0
      ? <div className="legal-intro">{document.intro.map((paragraph, index) => <LegalParagraph key={index} text={paragraph} />)}</div>
      : null}
    {document.sections.map(section => <section className="document-section" key={section.heading}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph, index) => <LegalParagraph key={index} text={paragraph} />)}
    </section>)}
  </article>;
}

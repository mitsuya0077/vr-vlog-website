import legal from "../../public/legal-documents.json";
import { LegalParagraph } from "../components/LegalDocument";
import { Subpage } from "../components/SiteChrome";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata(
  "/commerce/",
  legal.commerce.title,
  "スマホ版VR Vlog Proの販売事業者、料金、支払時期、提供条件、解約と返金について。",
);

// Use the same clauses as the terms for scope, billing and cancellation.
const conditions = ["2.", "2-2.", "2-3."].map(number => {
  const section = legal.terms.sections.find(s => s.heading.startsWith(number + " "));
  if (!section) throw new Error("Missing Pro terms " + number);
  return { ...section, heading: section.heading.slice(number.length + 1) };
});

export default function Commerce() {
  return <Subpage title={legal.commerce.title}>
    <article className="legal-document" aria-label={legal.commerce.title}>
      {[...legal.commerce.sections, ...conditions].map(section =>
        <section className="document-section" key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map(text => <LegalParagraph key={text} text={text} />)}
        </section>
      )}
      <p><a className="text-link" href="/terms/">利用規約</a></p>
    </article>
  </Subpage>;
}

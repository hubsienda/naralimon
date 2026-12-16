import { getPublicCopy } from "@/lib/public-content";
import type { Locale } from "@/lib/types";

export default function HomePage({ locale }: { locale: Locale }) {
  const c = getPublicCopy(locale).hero;
  return (
    <main className="naralimon-teaser">
      <div className="teaser-decoration" aria-hidden="true">
        <span className="teaser-shape-one" />
        <span className="teaser-shape-two" />
      </div>
      <div className="shell teaser-content">
        <p className="teaser-kicker">{c.kicker}</p>
        <h1>{c.title}</h1>
        <p className="teaser-lead">{c.lead}</p>
        <p className="teaser-coming">{c.soon}</p>
      </div>
    </main>
  );
}

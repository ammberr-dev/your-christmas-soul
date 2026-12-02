import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Credits",
  description: "Credits and inspirations for The Christmas Within.",
};

export default function CreditsPage() {
  return (
    <main className="screen">
      <div className="app-shell flex flex-1 flex-col">
        <div className="status-row">
          <span>11:47</span>
        </div>

        <article className="py-10">
          <p className="chapter-tag">Credits</p>
          <h1 className="screen-title">เครดิต</h1>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--muted)]">
            <section>
              <h2 className="text-base text-[var(--ink)]">เรื่องราว</h2>
              <p className="mt-1">
                ได้แรงบันดาลใจจาก <em>A Christmas Carol</em> ของ Charles Dickens (public domain)
                reinterpreted as a contemporary Bangkok Christmas story for 2026.
              </p>
            </section>

            <section>
              <h2 className="text-base text-[var(--ink)]">คำถามและผลลัพธ์</h2>
              <p className="mt-1">
                Christmas Soul framework, 13-question structure and eight archetypes developed for
                this campaign.
              </p>
            </section>

            <section>
              <h2 className="text-base text-[var(--ink)]">ฟอนต์และไอคอน</h2>
              <p className="mt-1">
                Cormorant Garamond และ IBM Plex Sans Thai via Google Fonts (SIL Open Font License).
                Icons by Lucide (ISC License).
              </p>
            </section>

            <section>
              <h2 className="text-base text-[var(--ink)]">เสียง</h2>
              <p className="mt-1">
                Ambient audio will be credited here before launch. No third-party audio is bundled
                yet.
              </p>
            </section>

            <section>
              <h2 className="text-base text-[var(--ink)]">ภาพ</h2>
              <p className="mt-1">
                Art direction: painterly midnight, amber and silver. Scene art and share templates
                will be credited to their illustrators before launch.
              </p>
            </section>
          </div>

          <a className="btn-ghost mt-8" href="/">
            กลับหน้าแรก · Home
          </a>
        </article>
      </div>
    </main>
  );
}

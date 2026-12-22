import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { currentLanguage } from '../../i18n';
import { assetUrl } from '../../utils/assetUrl';

// GuidePage is the frame of every guide part: a way back to the guide index,
// the part title and its intro, then the sections.
export function GuidePage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  const { t } = useTranslation();

  return (
    <div className="flex w-full max-w-[760px] flex-col gap-6 px-4 py-6 pb-16 text-left md:px-6">
      <div className="flex flex-col gap-2">
        <Link
          to="/guide"
          className="w-fit text-sm text-muted hover:text-foreground"
        >
          ← {t('guide.back')}
        </Link>
        <h1 className="text-3xl font-semibold">{title}</h1>
        <p className="text-muted">{intro}</p>
      </div>
      {children}
    </div>
  );
}

// GuideContents lists the sections of the current part. The links jump to the
// sections on the same page.
export function GuideContents({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('guide.contents')}
      className="flex flex-col gap-2 rounded-2xl border border-border bg-default/40 p-4"
    >
      <p className="text-sm font-medium">{t('guide.contents')}</p>
      <ul className="flex flex-col gap-1 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="text-accent hover:underline">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// GuideSection is one section of a guide part. scroll-mt keeps its heading
// below the sticky header when a contents link jumps to it.
export function GuideSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-20 flex-col gap-3">
      <h2 className="text-2xl font-medium">{title}</h2>
      {children ?? <GuidePlaceholder />}
    </section>
  );
}

// GuideBullets is an unordered list for several options or facts.
export function GuideBullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1 pl-5 marker:text-muted">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

// GuideBlocks is the common shape of a guide section: an intro paragraph,
// ordered steps or bullets and an optional note.
export function GuideBlocks({
  intro,
  steps = [],
  bullets = [],
  note,
}: {
  intro?: string;
  steps?: string[];
  bullets?: string[];
  note?: string;
}) {
  return (
    <>
      {intro && <p>{intro}</p>}
      {steps.length > 0 && <GuideSteps steps={steps} />}
      {bullets.length > 0 && <GuideBullets items={bullets} />}
      {note && <GuideNote>{note}</GuideNote>}
    </>
  );
}

export type GuidePictureName =
  | 'login'
  | 'events'
  | 'join'
  | 'new-game'
  | 'penalty'
  | 'menu'
  | 'result'
  | 'rating'
  | 'manage'
  | 'members'
  | 'tournament-desk'
  | 'tournament-table';

// GuidePicture is a screenshot in the current language, with its alt text
// and caption from the guide texts.
export function GuidePicture({ name }: { name: GuidePictureName }) {
  const { t } = useTranslation();

  return (
    <GuideImage
      name={name}
      alt={t(`guide.images.${name}.alt`)}
      caption={t(`guide.images.${name}.caption`)}
    />
  );
}

export function GuidePlaceholder() {
  const { t } = useTranslation();

  return <p className="text-sm italic text-muted">{t('guide.placeholder')}</p>;
}

// GuideSteps is a numbered list: the numbers match the badges on the
// annotated screenshot above it.
export function GuideSteps({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col gap-2">
      {steps.map((step, index) => (
        <li key={index} className="flex items-start gap-3">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#6d28d9] text-sm font-medium text-white">
            {index + 1}
          </span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}

// GuideNote is a short remark that is easy to miss in the steps.
export function GuideNote({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-xl border-l-4 border-accent bg-accent-soft px-4 py-3 text-sm">
      {children}
    </aside>
  );
}

// GuideRelated links to another topic that continues this one.
export function GuideRelated({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  const { t } = useTranslation();

  return (
    <p className="text-sm text-muted">
      {t('guide.related')}:{' '}
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 && ', '}
          {link.href.startsWith('/') ? (
            <Link to={link.href} className="text-accent hover:underline">
              {link.label}
            </Link>
          ) : (
            <a href={link.href} className="text-accent hover:underline">
              {link.label}
            </a>
          )}
        </span>
      ))}
    </p>
  );
}

// GuideImage shows a screenshot of the phone layout in the current language.
export function GuideImage({
  name,
  alt,
  caption,
}: {
  name: string;
  alt: string;
  caption: string;
}) {
  const language = currentLanguage();

  return (
    <figure className="flex w-full max-w-[450px] flex-col gap-2">
      <img
        src={assetUrl(`guide/${language}/${name}.webp`)}
        alt={alt}
        width={900}
        height={1808}
        className="h-auto w-full rounded-2xl border border-border bg-default"
        loading="lazy"
      />
      <figcaption className="text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

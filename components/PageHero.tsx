import type { ReactNode } from "react";
import FallbackImage from "./FallbackImage";
import Breadcrumb, { type Crumb } from "./Breadcrumb";

type PageHeroProps = { title: ReactNode; lead: string; trail?: Crumb[]; current: string; children?: ReactNode };

export default function PageHero({ title, lead, trail, current, children }: PageHeroProps) {
  return (
    <section className="relative bg-page-hero border-b border-b-line pt-13 pb-16 max-lg:pb-54 overflow-hidden max-sm:pt-7.5 max-sm:px-0 [&_.section-title]:mb-5.5 [&_.lead]:max-w-170">
      <div className="media-frame bg-transparent! absolute inset-y-0 right-0 w-[52%] mask-l-from-35% mask-l-to-90% max-lg:inset-x-0 max-lg:top-auto max-lg:h-56 max-lg:w-auto max-lg:mask-l-from-100% max-lg:mask-l-to-100% max-lg:mask-t-from-45% max-lg:mask-t-to-100%" aria-hidden="true">
        <FallbackImage src="/photos/braise.jpg" alt="" width="1000" height="750" sizes="(max-width: 1000px) 100vw, 52vw" loading="eager" />
      </div>
      <div className="wrap relative z-1 lg:pr-[min(46%,590px)]">
        <Breadcrumb trail={trail} current={current} />
        <h1 className="section-title">{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </section>
  );
}

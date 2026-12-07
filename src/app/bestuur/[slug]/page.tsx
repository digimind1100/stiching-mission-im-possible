import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { boardMembers } from "@/lib/board-members";

type MemberPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return boardMembers.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: MemberPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = boardMembers.find((item) => item.slug === slug);

  return {
    title: member
      ? `${member.name} | Stichting Mission (im)Possible`
      : "Bestuur | Stichting Mission (im)Possible",
  };
}

export default async function BoardMemberPage({ params }: MemberPageProps) {
  const { slug } = await params;
  const member = boardMembers.find((item) => item.slug === slug);

  if (!member) notFound();

  return (
    <>
    <main className="member-profile-page">
      <section className="member-profile-hero" aria-labelledby="member-title">
        <div className="content-width member-profile-inner">
          <Link className="member-back-link" href="/#ons-bestuur">
            <span aria-hidden="true">←</span> Terug naar Ons Bestuur
          </Link>

          <div className="member-profile-heading">
            <div className="member-profile-copy">
              <p className="eyebrow eyebrow-light">Ons bestuur · {member.position}</p>
              <h1 id="member-title">{member.name}</h1>
              <p className="member-profile-lead">
                Maak kennis met de mensen achter Stichting Mission (im)Possible.
              </p>
            </div>
            <Image
              className={`member-profile-photo member-profile-photo-${member.slug}`}
              src={member.image}
              alt={`Profielfoto van ${member.name}`}
              width={480}
              height={480}
              sizes="(max-width: 560px) 210px, 260px"
              priority
            />
          </div>
        </div>
      </section>

      <section className="member-introduction-section" aria-labelledby="introduction-title">
        <article className="content-width member-introduction">
          <p className="eyebrow eyebrow-green">Persoonlijk verhaal</p>
          <h2 id="introduction-title">Over {member.name}</h2>
          <div className="member-introduction-copy">
            {member.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="member-profile-actions">
            <Link className="button button-pink member-close-button" href="/#ons-bestuur">
              Sluiten <span aria-hidden="true">×</span>
            </Link>
            <Link className="text-link text-link-dark" href="/#ons-bestuur">
              Terug naar alle bestuursleden <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      </section>
    </main>

    <footer className="site-footer">
      <div className="footer-inner content-width">
        <Link className="footer-brand" href="/">
          Stichting Mission im Possible
        </Link>
        <p>Gezondheid · Onderwijs · Natuur · Samenleving</p>
        <Link href="/#ons-bestuur">Terug naar Ons Bestuur ↑</Link>
      </div>
    </footer>
    </>
  );
}

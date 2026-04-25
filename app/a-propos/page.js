/**
 * @module app/a-propos/page
 * @description Page "À propos" de Kasa.
 * Server Component statique – présente la mission et les valeurs de Kasa.
 * Contenu entièrement pré-rendu au build (SSG).
 */
import Image from 'next/image';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'À propos',
  description: 'Découvrez la mission et les valeurs de Kasa, plateforme de location entre particuliers.',
};

export default function AboutPage() {
  return (
    <article className="about-page">
      <header className="intro centered">
        <h1>À propos</h1>
        <p>Chez Kasa, nous croyons que chaque voyage mérite un lieu unique où se sentir bien.</p>
        <p>Depuis notre création, nous mettons en relation des voyageurs en quête d&apos;authenticité avec des hôtes passionnés qui aiment partager leur région et leurs bonnes adresses.</p>
      </header>

      <figure className="about-hero">
        <Image
          src="https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1600&q=70"
          alt="Cabane en bois au coeur de la forêt"
          width={1600}
          height={900}
          sizes="100vw"
          style={{ width: '100%', height: 'auto', objectFit: 'cover', borderRadius: 'var(--banner-radius)' }}
          priority
        />
      </figure>

      <section className="mission-block">
        <div>
          <h2>Notre mission est simple :</h2>
          <ol>
            <li>Offrir une plateforme fiable et simple d&apos;utilisation</li>
            <li>Proposer des hébergements variés et de qualité</li>
            <li>Favoriser des échanges humains et chaleureux entre hôtes et voyageurs</li>
          </ol>
          <p className="mission-conclusion">
            Que vous cherchiez un appartement cosy en centre-ville, une maison en bord de
            mer ou un chalet à la montagne, Kasa vous accompagne pour que chaque séjour
            devienne un souvenir inoubliable.
          </p>
        </div>
        <figure>
          <Image
            src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=70"
            alt="Chalet moderne illuminé en soirée"
            width={900}
            height={1080}
            sizes="(max-width: 768px) 100vw, 40vw"
            style={{ width: '100%', height: 'auto', objectFit: 'cover', borderRadius: 'var(--banner-radius)' }}
            loading="lazy"
          />
        </figure>
      </section>
    </article>
  );
}

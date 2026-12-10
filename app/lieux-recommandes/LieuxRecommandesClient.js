'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin } from 'lucide-react';
import { SectionLabel } from '../components/AnimatedWave';
import { gtagEvent } from '../lib/gtag';
import { LIEUX } from './lieux';

/* Lieux de réception recommandés (créée le 05/12/2026, renommée le 10/12/2026 : on parle de
   recommandation, pas de partenariat).
   Mise en page en liste d'une colonne : une fiche par lieu, pleine largeur, qui tient aussi
   bien avec un seul lieu qu'avec quinze. Photo facultative sous le nom du lieu, seulement avec
   l'accord écrit du lieu et le nom du photographe ; pas de distance. Les données sont dans ./lieux.js. */

const CSS = `
  .lp-focus:focus-visible { outline: 2px solid var(--lime); outline-offset: 3px; }
  .lp-page h1, .lp-page h2, .lp-page h3 { text-wrap: balance; }
  .lp-page p { text-wrap: pretty; }
  .lp-fiche { display: grid; grid-template-columns: 1fr; gap: 20px; }
  .lp-reperes { display: grid; grid-template-columns: 1fr; gap: 0; }
  .lp-repere { padding: 12px 0; border-top: 1px solid var(--separator); }
  .lp-lien { text-decoration: underline; text-decoration-color: rgba(184,239,11,0.35);
    text-underline-offset: 4px; transition: text-decoration-color 0.2s; }
  .lp-lien:hover { text-decoration-color: var(--lime); }
  .lp-texte-lien { color: var(--text); text-decoration: underline;
    text-decoration-color: rgba(255,255,255,0.3); text-underline-offset: 3px; transition: color 0.2s; }
  .lp-texte-lien:hover { color: var(--lime); }
  @media (min-width: 640px) {
    .lp-reperes { grid-template-columns: repeat(3, 1fr); gap: 20px; }
  }
  @media (min-width: 900px) {
    .lp-fiche { grid-template-columns: minmax(260px, 1fr) 1.7fr; gap: 48px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .lp-lien, .lp-texte-lien { transition: none; }
  }
`;

const corps = { color: 'rgba(255,255,255,0.82)', fontSize: 17, lineHeight: 1.7 };
const titreSection = {
  fontFamily: 'var(--font-display), sans-serif', fontWeight: 700,
  fontSize: 'clamp(24px, 3.2vw, 32px)', lineHeight: 1.2, marginBottom: 16,
};
const etiquette = {
  fontFamily: 'var(--font-mono), monospace', fontSize: 12, letterSpacing: '0.14em',
  textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600,
};

function FicheLieu({ lieu, premier }) {
  return (
    <article
      aria-labelledby={`lieu-${lieu.id}`}
      className="lp-fiche"
      style={{
        background: 'var(--card)', border: '1px solid var(--separator)', borderRadius: 12,
        padding: 'clamp(24px, 4vw, 40px)',
      }}
    >
      <div>
        <p style={{ ...etiquette, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
          {lieu.departement} · {lieu.commune}
        </p>
        <h3 id={`lieu-${lieu.id}`} style={{
          fontFamily: 'var(--font-display), sans-serif', fontWeight: 700,
          fontSize: 'clamp(24px, 3vw, 30px)', lineHeight: 1.15,
        }}>
          {lieu.nom}
        </h3>
        {lieu.photo && (
          <figure style={{ marginTop: 20 }}>
            <Image
              src={lieu.photo.src}
              width={lieu.photo.largeur}
              height={lieu.photo.hauteur}
              alt={lieu.photo.alt}
              sizes="(min-width: 900px) 360px, 100vw"
              preload={premier}
              style={{
                display: 'block', width: '100%', height: 'auto', aspectRatio: '3 / 2',
                objectFit: 'cover', borderRadius: 8,
              }}
            />
            {lieu.photo.credit && (
              <figcaption style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 8 }}>
                Photo{'\u00a0'}: {lieu.photo.credit}
              </figcaption>
            )}
          </figure>
        )}
      </div>

      <div>
        <p style={{ ...corps, marginBottom: 20 }}>{lieu.resume}</p>

        <dl className="lp-reperes" style={{ marginBottom: 24 }}>
          {lieu.reperes.map((r) => (
            <div key={r.label} className="lp-repere">
              <dt style={{ ...etiquette, marginBottom: 6 }}>{r.label}</dt>
              <dd style={{ color: 'var(--text)', fontSize: 16, lineHeight: 1.5 }}>{r.texte}</dd>
            </div>
          ))}
        </dl>

        <a
          href={lieu.site}
          target="_blank"
          rel="noopener"
          aria-label={`Voir le site de ${lieu.nom} (nouvel onglet)`}
          className="lp-focus lp-lien"
          onClick={() => gtagEvent('clic_lieu_recommande', { lieu: lieu.id })}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 44,
            color: 'var(--lime)', fontWeight: 600, fontSize: 16,
          }}
        >
          Voir le site du lieu
          <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function LieuxRecommandesClient() {
  return (
    <div className="lp-page" style={{ padding: '120px 24px 96px' }}>
      <style>{CSS}</style>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>

        {/* En-tête */}
        <header style={{ maxWidth: 720, marginBottom: 56 }}>
          <SectionLabel>Lieux recommandés</SectionLabel>
          <h1 style={{
            fontFamily: 'var(--font-display), sans-serif', fontWeight: 700,
            fontSize: 'clamp(32px, 5vw, 52px)', lineHeight: 1.1, marginBottom: 20,
          }}>
            Des lieux de réception que nous vous recommandons
          </h1>
          <p style={{ ...corps, fontSize: 18 }}>
            Vous cherchez encore votre salle ? Chaque lieu de cette liste a accepté d&apos;y figurer,
            et nous y préparons votre soirée en lien direct avec son équipe : implantation, horaires,
            niveau sonore, accès.
          </p>
        </header>

        {/* Liste des lieux */}
        <section aria-labelledby="titre-liste" style={{ marginBottom: 80 }}>
          <h2 id="titre-liste" style={titreSection}>Les lieux que nous recommandons</h2>
          <ul style={{ listStyle: 'none', display: 'grid', gap: 20 }}>
            {LIEUX.map((lieu, i) => (
              <li key={lieu.id}><FicheLieu lieu={lieu} premier={i === 0} /></li>
            ))}
          </ul>
        </section>

        {/* Pour les couples */}
        <section aria-labelledby="titre-couples" style={{
          borderTop: '1px solid var(--separator)', paddingTop: 64, marginBottom: 80, maxWidth: 720,
        }}>
          <h2 id="titre-couples" style={titreSection}>Vous avez trouvé votre lieu ?</h2>
          <p style={{ ...corps, marginBottom: 28 }}>
            Qu&apos;il figure dans cette liste ou non, nous préparons votre soirée avec le même soin :
            six mois avant le mariage, nous visitons le lieu avec vous pour caler l&apos;organisation
            technique (implantation, accès, contraintes du lieu).
          </p>
          <a
            href="/devis/mariage-contact"
            className="btn-primary lp-focus"
            onClick={() => gtagEvent('funnel_step', { profil: 'mariage', step_name: 'lieux_recommandes_cta' })}
            style={{ minHeight: 48, fontSize: 16, fontFamily: 'var(--font-display), sans-serif' }}
          >
            Vérifier la disponibilité de ma date
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
          <p style={{ color: 'var(--text-muted)', fontSize: 15, lineHeight: 1.6, marginTop: 20 }}>
            Pour un événement d&apos;entreprise ou une fête privée :{' '}
            <Link href="/devis" className="lp-focus lp-texte-lien">choisir mon type d&apos;événement</Link>.
          </p>
        </section>

        {/* Pour les lieux */}
        <section aria-labelledby="titre-lieux" style={{
          background: 'var(--card2)', border: '1px solid var(--separator)', borderRadius: 12,
          padding: 'clamp(28px, 5vw, 48px)',
        }}>
          <SectionLabel>Pour les lieux de réception</SectionLabel>
          <h2 id="titre-lieux" style={titreSection}>Vous accueillez des mariages ou des événements ?</h2>
          <p style={{ ...corps, marginBottom: 20, maxWidth: 680 }}>
            Nous vous proposons de nous recommander mutuellement, simplement :
          </p>
          <ul style={{ listStyle: 'none', display: 'grid', gap: 14, marginBottom: 32, maxWidth: 720 }}>
            {[
              "Une recommandation croisée : votre lieu présenté sur cette page et recommandé aux couples qui cherchent encore leur salle, Myracoustic recommandé à vos clients parmi vos prestataires.",
              "Une installation pensée pour votre lieu : horaires, niveau sonore, accès, alimentation électrique, et tout est testé avant l'arrivée des invités.",
              'Un seul interlocuteur pour le DJ, le son, la lumière et la vidéo.',
            ].map((texte) => (
              <li key={texte} style={{ ...corps, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Check size={18} strokeWidth={2.2} aria-hidden="true"
                  style={{ color: 'var(--lime)', flexShrink: 0, marginTop: 5 }} />
                <span>{texte}</span>
              </li>
            ))}
          </ul>
          <a
            href="mailto:contact@myracoustic.com?subject=Recommandation%20%E2%80%93%20lieu%20de%20r%C3%A9ception"
            className="btn-secondary lp-focus"
            onClick={() => gtagEvent('contact_lieu_recommande', { canal: 'email' })}
            style={{ minHeight: 48, fontSize: 16 }}
          >
            <Mail size={17} strokeWidth={1.8} aria-hidden="true" />
            Écrire à Myrio
          </a>
          <p style={{ color: 'var(--text-muted)', fontSize: 15, lineHeight: 1.6, marginTop: 16 }}>
            contact@myracoustic.com ou{' '}
            <a href="tel:+33768533308" className="lp-focus lp-texte-lien"
              style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44 }}
              onClick={() => gtagEvent('contact_lieu_recommande', { canal: 'telephone' })}>
              07 68 53 33 08
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}

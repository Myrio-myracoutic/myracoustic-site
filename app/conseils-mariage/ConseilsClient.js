'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatedWave, SectionLabel } from '../components/AnimatedWave';
import { gtagEvent } from '../lib/gtag';
import { ARTICLES, dateFr } from './articles.mjs';

/* Page sommaire de la rubrique « Conseils mariage » (10/12) : la liste des articles, du plus récent
   au plus ancien. Une carte = un article = un seul lien (toute la carte se clique).
   La liste vient de `articles.mjs` : ajouter un article là-bas suffit à le faire apparaître ici. */

const CSS = `
  .conseils-focus:focus-visible { outline: 2px solid var(--lime); outline-offset: 3px; border-radius: 12px; }
  .conseils h1, .conseils h2 { text-wrap: balance; }
  .conseils p { text-wrap: pretty; }
  .conseils-carte { transition: border-color 0.2s; }
  .conseils-carte:hover { border-color: var(--lime); }
  .conseils-carte:hover .conseils-lire { text-decoration: underline; text-underline-offset: 4px; }
  .conseils-cta { transition: filter 0.2s; }
  .conseils-cta:hover { filter: brightness(1.08); }
  @media (prefers-reduced-motion: reduce) { .conseils-carte, .conseils-cta { transition: none; } }
`;

export default function ConseilsClient() {
  return (
    <div className="conseils" style={{ paddingTop: 70 }}>
      <style>{CSS}</style>

      <header style={{
        padding: 'clamp(48px,7vw,88px) clamp(20px,5vw,32px) clamp(56px,7vw,80px)',
        background: 'var(--bg)', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <SectionLabel>Conseils mariage</SectionLabel>
          <h1 style={{
            fontFamily: 'var(--font-display), sans-serif', fontSize: 'clamp(30px,4.6vw,48px)',
            fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.01em', marginBottom: 20,
          }}>
            Nos conseils pour préparer votre mariage
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.86)', fontSize: 'clamp(17px,1.6vw,19px)', lineHeight: 1.7 }}>
            La musique, le choix du DJ, la préparation de la soirée : les conseils de Myrio, DJ depuis 26 ans
            et fondateur de Myracoustic, pour que votre journée vous ressemble.
          </p>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 50, zIndex: 1 }}>
          <AnimatedWave bars={48} height={50} opacity={0.45} />
        </div>
      </header>

      <div style={{ padding: 'clamp(40px,6vw,64px) clamp(20px,5vw,32px) clamp(56px,7vw,80px)', background: 'var(--bg-dark)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <h2 style={{
            fontFamily: 'var(--font-mono), monospace', fontSize: 13, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.62)', fontWeight: 600, marginBottom: 16,
          }}>
            Les articles
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 64px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {ARTICLES.map((a) => (
              <li key={a.chemin}>
                <Link href={a.chemin} className="conseils-focus conseils-carte" style={{
                  display: 'block', textDecoration: 'none', color: 'inherit', borderRadius: 14,
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)',
                  padding: 'clamp(20px,3vw,28px)',
                }}>
                  <span style={{
                    display: 'block', fontFamily: 'var(--font-display), sans-serif', fontSize: 12,
                    letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--lime)', marginBottom: 10,
                  }}>
                    {a.rubrique}
                  </span>
                  <span style={{
                    display: 'block', fontFamily: 'var(--font-display), sans-serif', fontSize: 'clamp(20px,2.6vw,24px)',
                    fontWeight: 700, lineHeight: 1.25, color: '#fff', marginBottom: 10,
                  }}>
                    {a.titre}
                  </span>
                  <span style={{ display: 'block', color: 'rgba(255,255,255,0.78)', fontSize: 16, lineHeight: 1.65, marginBottom: 16 }}>
                    {a.resume}
                  </span>
                  <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ color: 'rgba(255,255,255,0.62)', fontSize: 14 }}>
                      Mis à jour le <time dateTime={a.modifie}>{dateFr(a.modifie)}</time> · Lecture : {a.lecture} min
                    </span>
                    <span className="conseils-lire" style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--lime)', fontSize: 15, fontWeight: 700,
                    }}>
                      Lire l&apos;article <ArrowRight size={17} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <section aria-labelledby="conseils-suite" style={{
            borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)',
            padding: 'clamp(22px,3vw,32px)',
          }}>
            <h2 id="conseils-suite" style={{
              fontFamily: 'var(--font-display), sans-serif', fontSize: 'clamp(22px,3vw,28px)', fontWeight: 700,
              lineHeight: 1.25, marginBottom: 12,
            }}>
              Vous préparez votre mariage ?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 17, lineHeight: 1.75, marginBottom: 24 }}>
              Commencez par vérifier que votre date est libre. Myrio vous rappelle ensuite pour faire connaissance
              et comprendre ce que vous imaginez.
            </p>
            <a href="/devis/mariage-contact" className="conseils-focus conseils-cta"
              onClick={() => gtagEvent('funnel_step', { profil: 'mariage', step_name: 'conseils_cta_sommaire' })}
              style={{
                background: 'var(--lime)', color: 'var(--bg)', padding: '15px 32px', borderRadius: 8,
                fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-display), sans-serif',
                textDecoration: 'none', display: 'inline-block', textAlign: 'center',
              }}
            >
              Vérifier la disponibilité de ma date →
            </a>
            <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: 14, marginTop: 12 }}>
              Gratuit · sans engagement · réponse sous 24h
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

'use client';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Lightbulb } from 'lucide-react';
import { AnimatedWave, SectionLabel } from '../components/AnimatedWave';
import { gtagEvent } from '../lib/gtag';
import { CITIES } from '../lib/cities';
import { autresArticles, dateFr } from './articles.mjs';
import { RUBRIQUE } from './article-seo.mjs';

/* Gabarit commun des articles de la rubrique « Conseils mariage » (10/12).
   Même langage visuel que /guide-dj-mariage : colonne de lecture étroite (720 px), texte en 17 px,
   signature en tête, sommaire cliquable, encadrés « Chez Myracoustic », une seule action principale en fin.
   Le contenu vient du fichier `contenu.mjs` de chaque article : ce gabarit n'écrit aucun texte de fond. */

const CSS = `
  .art-focus:focus-visible { outline: 2px solid var(--lime); outline-offset: 3px; border-radius: 6px; }
  .art h1, .art h2, .art h3 { text-wrap: balance; }
  .art p, .art li { text-wrap: pretty; }
  .art-lien { color: var(--lime); text-decoration: underline; text-underline-offset: 3px; }
  .art-lien:hover { text-decoration-thickness: 2px; }
  .art-ariane a { color: rgba(255,255,255,0.72); text-decoration: none; display: inline-flex; align-items: center; min-height: 44px; }
  .art-ariane a:hover { color: var(--lime); }
  .art-sommaire a { color: inherit; text-decoration: none; display: block; padding: 10px 0; }
  .art-sommaire a:hover .art-sommaire-nom { color: var(--lime); }
  .art-titres { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr; gap: 6px; }
  .art-app { display: grid; grid-template-columns: 1fr; gap: 24px; align-items: center; }
  .art-app-capture { width: 190px; margin: 0 auto; }
  .art-cta { transition: filter 0.2s; }
  .art-cta:hover { filter: brightness(1.08); }
  .art-carte { transition: border-color 0.2s; }
  .art-carte:hover { border-color: var(--lime); }
  @media (min-width: 640px) {
    .art-titres { grid-template-columns: 1fr 1fr; }
    .art-app { grid-template-columns: 1fr 200px; gap: 32px; }
    .art-app-capture { width: 200px; }
  }
  @media (prefers-reduced-motion: reduce) { .art-cta, .art-carte { transition: none; } }
`;

const corps = { color: 'rgba(255,255,255,0.82)', fontSize: 17, lineHeight: 1.75 };
const titreSection = {
  fontFamily: 'var(--font-display), sans-serif', fontSize: 'clamp(22px,3vw,28px)',
  fontWeight: 700, lineHeight: 1.25, marginBottom: 14,
};
const petitTitre = {
  fontFamily: 'var(--font-mono), monospace', fontSize: 13, letterSpacing: '0.14em',
  textTransform: 'uppercase', color: 'rgba(255,255,255,0.62)', margin: '24px 0 10px', fontWeight: 600,
};
const encadre = {
  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 12,
};

/* Un texte est une phrase, ou une liste de morceaux { t, href? } quand il contient un lien. */
function Texte({ contenu }) {
  if (typeof contenu === 'string') return contenu;
  return contenu.map((m, i) => (m.href
    ? <Link key={i} href={m.href} className="art-lien art-focus">{m.t}</Link>
    : <span key={i}>{m.t}</span>));
}

function Cta({ article }) {
  const cle = article.chemin.split('/').pop();
  return (
    <a href="/devis/mariage-contact" className="art-focus art-cta"
      onClick={() => gtagEvent('funnel_step', { profil: 'mariage', step_name: `article_cta_${cle}` })}
      style={{
        background: 'var(--lime)', color: 'var(--bg)', padding: '15px 32px', borderRadius: 8,
        fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-display), sans-serif',
        textDecoration: 'none', display: 'inline-block', textAlign: 'center',
      }}
    >
      Vérifier la disponibilité de ma date →
    </a>
  );
}

function ChezNous({ titre = 'Chez Myracoustic', children }) {
  return (
    <div style={{
      marginTop: 24, background: 'rgba(184,239,11,0.06)', borderLeft: '3px solid var(--lime)',
      borderRadius: '0 10px 10px 0', padding: '18px 22px',
    }}>
      <h3 style={{ ...petitTitre, margin: '0 0 8px', color: 'var(--lime)' }}>{titre}</h3>
      {children}
    </div>
  );
}

function Moment({ moment, numero }) {
  return (
    <section id={moment.id} style={{ marginBottom: 60, scrollMarginTop: 90 }}>
      <h2 style={titreSection}>
        <span style={{ color: 'var(--lime)' }}>{numero}.</span> {moment.titre}
      </h2>
      {moment.textes.map((t, i) => (
        <p key={i} style={{ ...corps, marginBottom: 14 }}><Texte contenu={t} /></p>
      ))}

      {moment.points && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '18px 0 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {moment.points.map((p) => (
            <li key={p.titre} style={{ ...corps, paddingLeft: 16, borderLeft: '2px solid var(--separator)' }}>
              <strong style={{ color: '#fff', fontWeight: 600 }}>{p.titre}.</strong> {p.texte}
            </li>
          ))}
        </ul>
      )}

      {moment.titres && (
        <>
          <h3 style={petitTitre}>Des idées de titres</h3>
          <ul className="art-titres">
            {moment.titres.map(([titre, artiste]) => (
              <li key={titre} style={{ ...encadre, borderRadius: 10, padding: '10px 16px', lineHeight: 1.4 }}>
                <span style={{ display: 'block', color: '#fff', fontSize: 16, fontWeight: 600 }}>{titre}</span>
                <span style={{ display: 'block', color: 'rgba(255,255,255,0.68)', fontSize: 15 }}>{artiste}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {moment.conseil && (
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginTop: 24 }}>
          <Lightbulb size={22} color="var(--lime)" aria-hidden="true" style={{ flexShrink: 0, marginTop: 3 }} />
          <p style={{ ...corps, fontSize: 16 }}>
            <strong style={{ color: '#fff', fontWeight: 600 }}>Le conseil du DJ.</strong> {moment.conseil}
          </p>
        </div>
      )}

      {moment.chezNous && (
        <ChezNous><p style={{ ...corps, fontSize: 16 }}>{moment.chezNous}</p></ChezNous>
      )}
    </section>
  );
}

export default function ArticleClient({ article }) {
  const { methode } = article;
  const aLireAussi = autresArticles(article.chemin);

  return (
    <div style={{ paddingTop: 70 }}>
      <style>{CSS}</style>

      <article className="art">
        {/* ── EN-TÊTE : fil d'Ariane, titre, signature, introduction ───── */}
        <header style={{
          padding: 'clamp(28px,5vw,56px) clamp(20px,5vw,32px) clamp(56px,7vw,80px)',
          backgroundImage: `url(${article.image})`, backgroundSize: 'cover', backgroundPosition: 'center',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: 'rgba(13,27,42,0.9)' }} />
          <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative', zIndex: 2 }}>
            <nav aria-label="Fil d'Ariane" className="art-ariane" style={{ marginBottom: 'clamp(16px,3vw,28px)' }}>
              <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, fontSize: 14 }}>
                <li><Link href="/" className="art-focus">Accueil</Link></li>
                <li aria-hidden="true" style={{ display: 'flex', color: 'rgba(255,255,255,0.45)' }}><ChevronRight size={15} /></li>
                <li><Link href={RUBRIQUE.chemin} className="art-focus">{RUBRIQUE.nom}</Link></li>
              </ol>
            </nav>

            <SectionLabel>{article.rubrique}</SectionLabel>
            <h1 style={{
              fontFamily: 'var(--font-display), sans-serif', fontSize: 'clamp(30px,4.6vw,48px)',
              fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.01em', marginBottom: 24,
            }}>
              {article.titre}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
              <span aria-hidden="true" style={{
                flexShrink: 0, width: 46, height: 46, borderRadius: '50%', background: 'var(--lime)', color: 'var(--bg)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display), sans-serif', fontWeight: 800, fontSize: 19,
              }}>{article.auteur.charAt(0)}</span>
              <div style={{ fontSize: 15, lineHeight: 1.5 }}>
                <p style={{ color: '#fff', fontWeight: 600 }}>Par {article.auteur}, {article.fonction}</p>
                <p style={{ color: 'rgba(255,255,255,0.68)' }}>
                  Mis à jour le <time dateTime={article.modifie}>{dateFr(article.modifie)}</time> · Lecture : {article.lecture} min
                </p>
              </div>
            </div>

            {article.intro.map((t, i) => (
              <p key={i} style={{
                ...corps, fontSize: 'clamp(17px,1.6vw,19px)', color: 'rgba(255,255,255,0.9)',
                marginBottom: i < article.intro.length - 1 ? 14 : 0,
              }}>
                <Texte contenu={t} />
              </p>
            ))}
          </div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 50, zIndex: 1 }}>
            <AnimatedWave bars={48} height={50} opacity={0.45} />
          </div>
        </header>

        <div style={{ padding: 'clamp(40px,6vw,64px) clamp(20px,5vw,32px) clamp(56px,7vw,80px)', background: 'var(--bg-dark)' }}>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {/* ── EN BREF : la réponse en une ligne par moment, avec un lien vers le détail ── */}
            <nav aria-label="Sommaire" className="art-sommaire" style={{ ...encadre, padding: '18px 24px 10px', marginBottom: 60 }}>
              <p style={{ ...petitTitre, margin: '0 0 4px', color: 'var(--lime)' }}>En bref</p>
              <ol style={{ margin: 0, paddingLeft: 22 }}>
                {article.moments.map((m) => (
                  <li key={m.id} style={{ color: 'rgba(255,255,255,0.82)', fontSize: 16, lineHeight: 1.5 }}>
                    <a href={`#${m.id}`} className="art-focus">
                      <span className="art-sommaire-nom" style={{ color: '#fff', fontWeight: 600 }}>{m.court}</span>
                      <span> : {m.enBref}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <p style={{ margin: '6px 0 0', borderTop: '1px solid var(--separator)', color: 'rgba(255,255,255,0.82)', fontSize: 16, lineHeight: 1.5 }}>
                <a href={`#${methode.id}`} className="art-focus">
                  <span className="art-sommaire-nom" style={{ color: '#fff', fontWeight: 600 }}>La méthode</span>
                  <span> : {methode.etapes.length} étapes pour ne rien oublier</span>
                </a>
              </p>
            </nav>

            {/* ── LES MOMENTS DE LA JOURNÉE ───────────────────────────── */}
            {article.moments.map((m, i) => <Moment key={m.id} moment={m} numero={i + 1} />)}

            {/* ── LA MÉTHODE + L'APPLICATION ──────────────────────────── */}
            <section id={methode.id} style={{ marginBottom: 60, scrollMarginTop: 90 }}>
              <h2 style={titreSection}>{methode.titre}</h2>
              <p style={{ ...corps, marginBottom: 18 }}>{methode.intro}</p>
              <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {methode.etapes.map((e, i) => (
                  <li key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <span aria-hidden="true" style={{
                      flexShrink: 0, width: 30, height: 30, borderRadius: '50%', border: '1.5px solid var(--lime)',
                      color: 'var(--lime)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-display), sans-serif', fontWeight: 700, fontSize: 15, marginTop: 1,
                    }}>{i + 1}</span>
                    <span style={corps}>{e}</span>
                  </li>
                ))}
              </ol>

              <ChezNous titre={methode.chezNous.titre}>
                <div className="art-app">
                  <div>
                    <p style={{ ...corps, fontSize: 16, marginBottom: 6 }}>{methode.chezNous.texte}</p>
                    <Link href={methode.chezNous.lien.href} className="art-lien art-focus" style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, fontSize: 16, fontWeight: 600,
                    }}>
                      {methode.chezNous.lien.t} <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  </div>
                  {/* Vraie capture de l'application (données d'exemple), comme sur /organisation-mariage. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={methode.chezNous.capture.src} alt={methode.chezNous.capture.alt}
                    width={780} height={1688} loading="lazy" decoding="async" className="art-app-capture"
                    style={{ height: 'auto', borderRadius: 18, border: '1px solid var(--separator)', display: 'block' }}
                  />
                </div>
              </ChezNous>
            </section>

            {/* ── QUESTIONS FRÉQUENTES (réponses visibles, sans rien à déplier) ── */}
            <section aria-labelledby="titre-faq" style={{ marginBottom: 60 }}>
              <h2 id="titre-faq" style={titreSection}>Questions fréquentes</h2>
              {article.faq.map((f) => (
                <div key={f.q} style={{ padding: '20px 0', borderTop: '1px solid var(--separator)' }}>
                  <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: 19, fontWeight: 600, lineHeight: 1.35, marginBottom: 8 }}>
                    {f.q}
                  </h3>
                  <p style={corps}>{f.r}</p>
                  {f.lien && (
                    <Link href={f.lien.href} className="art-lien art-focus" style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, fontSize: 16, fontWeight: 600,
                    }}>
                      {f.lien.t} <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              ))}
            </section>

            {/* ── LE MOT DE L'AUTEUR + ACTION PRINCIPALE ──────────────── */}
            <section aria-labelledby="mot-auteur" style={{ ...encadre, borderRadius: 16, padding: 'clamp(22px,3vw,32px)', marginBottom: 60 }}>
              <h2 id="mot-auteur" style={{ ...titreSection, marginBottom: 12 }}>Le mot de {article.auteur}</h2>
              <p style={{ ...corps, marginBottom: 26 }}>{article.conclusion}</p>
              <Cta article={article} />
              <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: 14, marginTop: 12 }}>
                Gratuit · sans engagement · réponse sous 24h
              </p>
            </section>

            {/* ── À LIRE AUSSI ─────────────────────────────────────────── */}
            {aLireAussi.length > 0 && (
              <nav aria-label="À lire aussi" style={{ marginBottom: 40 }}>
                <p style={{ ...petitTitre, margin: '0 0 12px' }}>À lire aussi</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {aLireAussi.map((a) => (
                    <li key={a.chemin}>
                      <Link href={a.chemin} className="art-focus art-carte" style={{
                        ...encadre, display: 'block', padding: '18px 22px', textDecoration: 'none', color: 'inherit',
                      }}>
                        <span style={{ display: 'block', fontFamily: 'var(--font-display), sans-serif', fontSize: 18, fontWeight: 600, lineHeight: 1.35, color: '#fff', marginBottom: 6 }}>
                          {a.titre}
                        </span>
                        <span style={{ display: 'block', color: 'rgba(255,255,255,0.72)', fontSize: 15, lineHeight: 1.6 }}>{a.resume}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* ── POUR ALLER PLUS LOIN (maillage interne) ─────────────── */}
            <nav aria-label="Pour aller plus loin">
              <p style={{ ...petitTitre, margin: '0 0 12px' }}>Pour aller plus loin</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {[
                  { href: RUBRIQUE.chemin, label: 'Tous nos conseils mariage' },
                  { href: '/mariage', label: 'Nos prestations mariage' },
                  { href: '/organisation-mariage', label: "L'application pour organiser votre mariage" },
                  { href: '/dj-mariage-mixte', label: 'DJ pour mariage mixte' },
                  ...CITIES.map((c) => ({ href: `/dj-mariage-${c.slug}`, label: `DJ mariage ${c.nom}` })),
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="art-focus art-carte" style={{
                      display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '10px 16px', borderRadius: 8,
                      border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.8)',
                      fontSize: 14, fontWeight: 600, textDecoration: 'none',
                    }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </article>
    </div>
  );
}

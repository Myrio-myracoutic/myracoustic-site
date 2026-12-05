'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';
import { AnimatedWave } from './AnimatedWave';
import { usePathname } from 'next/navigation';
import { devisHref } from '../lib/devis-href';

const SERVICES = ['Sonorisation', 'Éclairage', 'Vidéo & Mapping', 'Animation DJ'];

const NAV_LINKS = [
  { href: '/',                     label: 'Accueil' },
  { href: '/mariage',              label: 'Mariages' },
  { href: '/evenement-entreprise', label: 'Entreprises' },
  { href: '/evenements-prives',    label: 'Particuliers' },
  { href: '/organisation-mariage', label: 'Application de mariage' },
  { href: '/dj-mariage-mixte',     label: 'DJ mariage mixte' },
  { href: '/conseils-mariage',     label: 'Conseils mariage' },
  { href: '/lieux-partenaires',    label: 'Lieux partenaires' },
];

const CITY_LINKS = [
  { href: '/sonorisation-nantes',      label: 'Nantes' },
  { href: '/sonorisation-angers',      label: 'Angers' },
  { href: '/sonorisation-saint-nazaire', label: 'Saint-Nazaire' },
  { href: '/sonorisation-rennes',      label: 'Rennes' },
  { href: '/dj-mariage-nantes',        label: 'DJ Mariage Nantes' },
  { href: '/dj-mariage-angers',        label: 'DJ Mariage Angers' },
  { href: '/dj-mariage-rennes',        label: 'DJ Mariage Rennes' },
  { href: '/dj-mariage-saint-nazaire', label: 'DJ Mariage Saint-Nazaire' },
];

const LEGAL_LINKS = [
  { href: '/mentions-legales',           label: 'Mentions légales' },
  { href: '/cgv',                        label: 'Conditions générales' },
  { href: '/politique-confidentialite',  label: 'Politique de confidentialité' },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/mon-espace') || pathname?.startsWith('/auth') || pathname?.startsWith('/devis') || pathname?.startsWith('/admin') || pathname?.startsWith('/invitation') || pathname?.startsWith('/proposition') || pathname?.startsWith('/rendez-vous') || pathname === '/dj-mariage' || pathname === '/mariage-sans-stress' || pathname === '/organisation-mariage' || pathname === '/dj-mariage-mixte') return null;
  return (
    <footer style={{
      background: '#060e16',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '56px 32px 28px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 40, marginBottom: 48,
        }}>
          {/* Colonne marque */}
          <div>
            <Image src="/logo.png" alt="Myracoustic" width={122} height={60} style={{ height: 60, width: 'auto', marginBottom: 16 }} />
            <p style={{ color: 'rgba(255,255,255,0.62)', fontSize: 14, lineHeight: 1.8, maxWidth: 240 }}>
              Prestataire événementiel premium. Son, lumière, vidéo et DJ pour mariages et événements professionnels.
              Basé à Nort-sur-Erdre, intervient sur Nantes, Angers, Rennes, Saint-Nazaire et toute la région Pays de la Loire.
            </p>
          </div>

          {/* Services */}
          <div>
            <h2 style={{
              fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--lime)', marginBottom: 16,
              fontFamily: "var(--font-mono), monospace",
            }}>
              Services
            </h2>
            {SERVICES.map((s) => (
              <p key={s} style={{ color: 'rgba(255,255,255,0.62)', fontSize: 14, marginBottom: 9 }}>{s}</p>
            ))}
          </div>

          {/* Navigation */}
          <div>
            <h2 style={{
              fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--lime)', marginBottom: 16,
              fontFamily: "var(--font-mono), monospace",
            }}>
              Naviguer
            </h2>
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} style={{
                display: 'block', color: 'rgba(255,255,255,0.62)', fontSize: 14, marginBottom: 9,
                textDecoration: 'none', transition: 'color 0.2s',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--lime)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.62)'; }}
              >
                {l.label}
              </Link>
            ))}
            <a href={devisHref(pathname)} style={{
              display: 'block', color: 'rgba(255,255,255,0.62)', fontSize: 14, marginBottom: 9,
              textDecoration: 'none', transition: 'color 0.2s',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--lime)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.62)'; }}
            >
              Demander un devis
            </a>
          </div>

          {/* Zones */}
          <div>
            <h2 style={{
              fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--lime)', marginBottom: 16,
              fontFamily: "var(--font-mono), monospace",
            }}>
              Zones
            </h2>
            {CITY_LINKS.map((l) => (
              <Link key={l.href} href={l.href} style={{
                display: 'block', color: 'rgba(255,255,255,0.62)', fontSize: 14, marginBottom: 9,
                textDecoration: 'none', transition: 'color 0.2s',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--lime)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.62)'; }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h2 style={{
              fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--lime)', marginBottom: 16,
              fontFamily: "var(--font-mono), monospace",
            }}>
              Contact
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.62)', fontSize: 14, marginBottom: 9, display: 'flex', alignItems: 'center', gap: 7 }}>
              <MapPin size={13} strokeWidth={1.8} /> Nort-sur-Erdre — Loire-Atlantique
            </p>
            <p style={{ color: 'rgba(255,255,255,0.62)', fontSize: 14, marginBottom: 9, display: 'flex', alignItems: 'center', gap: 7 }}>
              <Phone size={13} strokeWidth={1.8} /> 07 68 53 33 08
            </p>
            <p style={{ color: 'rgba(255,255,255,0.62)', fontSize: 14, marginBottom: 9, display: 'flex', alignItems: 'center', gap: 7 }}>
              <Mail size={13} strokeWidth={1.8} /> contact@myracoustic.com
            </p>
            <a
              href="https://www.instagram.com/myracoustic.com_off/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Myracoustic sur Instagram"
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                color: 'rgba(255,255,255,0.62)', fontSize: 14, marginTop: 4,
                textDecoration: 'none', transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--lime)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.62)'; }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
            <a
              href="https://www.youtube.com/channel/UCwkJIzar5kZ30lZDRoQGCHg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Myracoustic sur YouTube"
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                color: 'rgba(255,255,255,0.62)', fontSize: 14, marginTop: 9,
                textDecoration: 'none', transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--lime)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.62)'; }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <path d="M10 9.5v5l4.5-2.5-4.5-2.5z" fill="currentColor" stroke="none" />
              </svg>
              YouTube
            </a>
          </div>
        </div>

        {/* Bas de page */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 22,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, whiteSpace: 'nowrap' }}>
              © 2026 Myracoustic.
            </p>
            <a href="https://app.myracoustic.com/connexion" style={{
              color: 'rgba(255,255,255,0.55)', fontSize: 12, fontWeight: 600,
              textDecoration: 'none', whiteSpace: 'nowrap',
              fontFamily: "var(--font-display), sans-serif",
              transition: 'color 0.2s',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--lime)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
            >
              Espace client
            </a>
            <span style={{ color: 'rgba(255,255,255,0.1)', fontSize: 12 }}>·</span>
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} style={{
                color: 'rgba(255,255,255,0.55)', fontSize: 12,
                textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,0.12)',
                transition: 'color 0.2s', whiteSpace: 'nowrap',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--lime)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
              >
                {l.label}
              </Link>
            ))}
            <button
              onClick={() => window.dispatchEvent(new Event('myra-cookie-prefs'))}
              style={{
                color: 'rgba(255,255,255,0.55)', fontSize: 12, background: 'none', border: 'none', padding: 0,
                cursor: 'pointer', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,0.12)',
                transition: 'color 0.2s', whiteSpace: 'nowrap', fontFamily: 'inherit',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--lime)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
            >
              Préférences cookies
            </button>
          </div>
          <AnimatedWave bars={28} height={28} opacity={0.5} />
        </div>
      </div>
    </footer>
  );
}

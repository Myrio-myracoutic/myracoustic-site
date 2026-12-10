/* Pièces communes des e-mails envoyés aux clients, invités et membres de l'équipe (05/12/2026,
   demande de Myrio : « tu fais ça pour toutes les pages », après les e-mails de proposition) :
   - cadre en largeur souple : max-width 560 px + viewport, il tient dans l'écran d'un téléphone ;
   - bouton aussi large que la colonne de texte (320 px au plus), cliquable sur toute sa surface,
     flèche collée au texte pour ne jamais passer seule à la ligne ;
   - pied de page : coordonnées et mentions de la société (Kbis du 21/01/2026), en 11 px, un seul
     bloc (2 lignes sur ordinateur).
   Fichier sans dépendance : importable par les tests (node) comme par l'application. */

export const TEL_AFFICHE = '07 68 53 33 08';
export const TEL_LIEN = 'tel:+33768533308';

export const VIEWPORT_EMAIL = '<head><meta name="viewport" content="width=device-width, initial-scale=1"></head>';

const lienPied = (href, texte) => `<a href="${href}" style="color:rgba(255,255,255,0.75);text-decoration:none;white-space:nowrap;">${texte}</a>`;
const insecable = (texte) => `<span style="white-space:nowrap;">${texte}</span>`;

/** Dernière ligne de la carte (`<tr>…</tr>`), à placer juste avant sa fermeture. */
export const PIED_EMAIL = `  <tr><td style="padding:20px 16px 24px;text-align:center;border-top:1px solid rgba(255,255,255,0.07);">
    <p style="color:rgba(255,255,255,0.55);font-size:11px;line-height:1.6;margin:0;-webkit-text-size-adjust:none;">${insecable('Myracoustic')} · ${lienPied(TEL_LIEN, TEL_AFFICHE)} · ${lienPied('mailto:contact@myracoustic.com', 'contact@myracoustic.com')} · ${lienPied('https://myracoustic.com', 'myracoustic.com')} · ${insecable('SASU au capital de 1 000 €')} · ${insecable('RCS Nantes 999 827 579')} · ${insecable('4 bis, La Haute Cosnière')}, ${insecable('44390 Nort-sur-Erdre')}</p>
  </td></tr>`;

/**
 * Bouton lime. `lien` doit déjà être sûr pour un attribut HTML (échappé par l'appelant s'il vient
 * d'une saisie). `marge` : marge CSS du bloc (centré par défaut).
 */
/**
 * Second bouton, sous le bouton lime : même largeur, contour clair, pour la réponse qui n'est pas
 * l'action attendue (08/12 : « Je laisse ma place », « Non, nous avons fait un autre choix »).
 * Mêmes règles que boutonEmail pour `lien` et `marge`.
 */
export function boutonEmailSecondaire(lien, texte, { marge = '0 auto 24px' } = {}) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:320px;margin:${marge};">
      <tr><td style="border:1px solid rgba(255,255,255,0.35);border-radius:8px;text-align:center;">
        <a href="${lien}" style="display:block;padding:13px 16px;color:#ffffff;font-size:15px;font-weight:700;line-height:20px;text-align:center;text-decoration:none;">${String(texte).trim()}</a>
      </td></tr>
    </table>`;
}

export function boutonEmail(lien, texte, { marge = '0 auto 24px' } = {}) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:320px;margin:${marge};">
      <tr><td style="background:#b8ef0b;border-radius:8px;text-align:center;">
        <a href="${lien}" style="display:block;padding:14px 16px;color:#060e16;font-size:15px;font-weight:700;line-height:20px;text-align:center;text-decoration:none;">${String(texte).trim().replace(/ →$/, ' →')}</a>
      </td></tr>
    </table>`;
}

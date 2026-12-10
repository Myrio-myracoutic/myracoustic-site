// Rubrique « Conseils mariage » : garde-fous sur chaque article.
// Un article mal rempli ne casse pas le build, mais il se voit dans Google (titre coupé, lien mort,
// page absente du plan du site). Ce test le dit avant la mise en ligne.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLES } from '../app/conseils-mariage/articles.mjs';
import { ARTICLE as MUSIQUE } from '../app/conseils-mariage/musique-mariage/contenu.mjs';

const racine = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const lire = (f) => fs.readFileSync(path.join(racine, f), 'utf8');
const sitemap = lire('app/sitemap.js');
const llms = lire('public/llms.txt');

// Les articles écrits avec le gabarit commun (le guide des 7 questions a sa propre page).
const AVEC_GABARIT = [MUSIQUE];

test('la liste des articles : chaque article a sa page, sa ligne dans le plan du site et dans llms.txt', () => {
  assert.ok(ARTICLES.length >= 2);
  assert.equal(new Set(ARTICLES.map((a) => a.chemin)).size, ARTICLES.length, 'deux articles ont la même adresse');
  for (const a of ARTICLES) {
    assert.ok(fs.existsSync(path.join(racine, 'app', a.chemin, 'page.js')), `page absente : ${a.chemin}`);
    assert.ok(sitemap.includes(`path: '${a.chemin}'`), `absent du plan du site : ${a.chemin}`);
    assert.ok(llms.includes(`https://myracoustic.com${a.chemin})`), `absent de llms.txt : ${a.chemin}`);
    assert.ok(a.titre && a.resume && a.rubrique && a.lecture > 0, `fiche incomplète : ${a.chemin}`);
    assert.match(a.modifie, /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.ok(sitemap.includes("path: '/conseils-mariage'"), 'page sommaire absente du plan du site');
});

for (const a of AVEC_GABARIT) {
  test(`${a.chemin} : longueurs lues par Google`, () => {
    // Le site ajoute « — Myracoustic » au titre de l'onglet : au-delà, Google le coupe.
    assert.ok(a.titreOnglet.length <= 60, `titre d'onglet trop long (${a.titreOnglet.length})`);
    assert.ok(a.description.length >= 110 && a.description.length <= 160, `description : ${a.description.length} caractères`);
    assert.match(a.publie, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(a.modifie >= a.publie, 'date de mise à jour avant la date de publication');
  });

  test(`${a.chemin} : ancres uniques, sections complètes`, () => {
    const ancres = [...a.moments.map((m) => m.id), a.methode.id];
    assert.equal(new Set(ancres).size, ancres.length, 'deux sections ont la même ancre');
    for (const m of a.moments) {
      assert.match(m.id, /^[a-z0-9-]+$/, `ancre invalide : ${m.id}`);
      assert.ok(m.titre && m.court && m.enBref && m.textes.length > 0, `section incomplète : ${m.id}`);
      for (const t of m.titres || []) assert.equal(t.length, 2, `titre sans artiste dans ${m.id}`);
    }
    assert.ok(a.faq.length >= 3);
    for (const f of a.faq) assert.ok(f.q.endsWith('?') && f.r.length > 40, `question incomplète : ${f.q}`);
  });

  test(`${a.chemin} : règles de contenu (aucun prix, pas de devis en ligne, vouvoiement)`, () => {
    const texte = JSON.stringify(a);
    assert.doesNotMatch(texte, /€|\beuros?\b/i, 'un prix dans un article');
    assert.doesNotMatch(texte, /devis en ligne|simulateur|devis instantané/i);
    // Limites de mot qui comptent les lettres accentuées (sinon « êtes » ressemble à « tes »).
    assert.doesNotMatch(texte, /(?<!\p{L})(tu|ton|ta|tes|toi)(?!\p{L})/iu, 'tutoiement');
  });

  test(`${a.chemin} : les liens internes mènent à une page qui existe`, () => {
    const liens = [...JSON.stringify(a).matchAll(/"href":"(\/[^"#?]*)/g)].map((m) => m[1]);
    assert.ok(liens.length > 0);
    for (const l of liens) {
      assert.ok(fs.existsSync(path.join(racine, 'app', l, 'page.js')), `lien vers une page absente : ${l}`);
    }
  });
}

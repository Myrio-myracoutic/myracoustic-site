import ArticleClient from '../ArticleClient';
import { metadataArticle, donneesStructurees } from '../article-seo.mjs';
import { ARTICLE } from './contenu.mjs';

export const metadata = metadataArticle(ARTICLE);

export default function Page() {
  return (
    <>
      {donneesStructurees(ARTICLE).map((d) => (
        <script key={d['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <ArticleClient article={ARTICLE} />
    </>
  );
}

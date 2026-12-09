import Link from "next/link";
import { listArticles } from "../lib/articles";

export const dynamic = "force-dynamic";

export default function LibraryPage() {
  const articles = listArticles();
  return (
    <>
      <div className="title-row">
        <h1>My library</h1>
        <Link className="button" href="/articles/new">Add article</Link>
      </div>
      {articles.length === 0 ? (
        <p className="empty">Save your first article to start reading.</p>
      ) : (
        <ul className="articles">
          {articles.map((article) => (
            <li key={article.id}>
              <Link href={`/articles/${article.id}`}>{article.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

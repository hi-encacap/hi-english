import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle } from "../../../lib/articles";

export const dynamic = "force-dynamic";

export default async function ArticlePage({ params }: PageProps<"/articles/[id]">) {
  const { id } = await params;
  const article = getArticle(id);
  if (!article) notFound();
  return (
    <>
      <Link className="back" href="/">← My library</Link>
      <article>
        <h1>{article.title}</h1>
        <div className="article-text">{article.body}</div>
      </article>
    </>
  );
}

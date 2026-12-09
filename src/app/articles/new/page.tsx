import Link from "next/link";
import { ArticleForm } from "./article-form";

export const metadata = { title: "Add article" };

export default function NewArticlePage() {
  return (
    <>
      <Link className="back" href="/">← My library</Link>
      <h1>Add article</h1>
      <ArticleForm />
    </>
  );
}

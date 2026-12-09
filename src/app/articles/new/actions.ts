"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { saveArticle } from "../../../lib/articles";

export type ArticleFormState = { title: string; body: string; error: string };

export async function addArticle(
  _previous: ArticleFormState,
  fields: FormData,
): Promise<ArticleFormState> {
  const titleField = fields.get("title");
  const bodyField = fields.get("body");
  const title = typeof titleField === "string" ? titleField.trim() : "";
  const body = typeof bodyField === "string" ? bodyField.trim() : "";
  if (!title || !body) return { title, body, error: "Enter a title and some article text." };
  if (title.length > 250 || body.length > 100_000) {
    return { title, body, error: "Use up to 250 characters for the title and 100,000 for the article." };
  }

  const id = saveArticle(title, body);
  revalidatePath("/");
  redirect(`/articles/${id}`);
}

"use client";

import { useActionState } from "react";
import { addArticle } from "./actions";

export function ArticleForm() {
  const [state, submit, pending] = useActionState(addArticle, { title: "", body: "", error: "" });
  return (
    <form action={submit}>
      <label htmlFor="title">Title</label>
      <input id="title" name="title" defaultValue={state.title} maxLength={250} required />
      <label htmlFor="body">Article text</label>
      <textarea id="body" name="body" defaultValue={state.body} rows={10} maxLength={100_000} required />
      {state.error && <p role="alert">{state.error}</p>}
      <button className="button" disabled={pending}>{pending ? "Saving…" : "Save article"}</button>
    </form>
  );
}

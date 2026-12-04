import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <main className="shell inner-page">
      <h1>Blog</h1>
      <p>No posts published yet.</p>
    </main>
  );
}

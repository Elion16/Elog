import { notFound } from "next/navigation";
import { getPostBySlug, getAllPostSlugs } from "@/lib/posts";

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "文章不存在" };

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen p-8">
      <article className="max-w-4xl mx-auto">
        <header className="mb-8">
          <a href="/" className="text-blue-600 hover:underline">
            ← 返回首页
          </a>
          <h1 className="text-4xl font-bold mt-4 mb-2">{post.title}</h1>
          {post.date && (
            <p className="text-muted-foreground">发布于：{post.date}</p>
          )}
        </header>

        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <footer className="mt-12 pt-8 border-t">
          <a href="/" className="text-blue-600 hover:underline">
            ← 返回首页
          </a>
        </footer>
      </article>
    </main>
  );
}

import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-2">我的技术博客</h1>
          <p className="text-muted-foreground">
            基于 Next.js + Obsidian + Claude 的智能博客
          </p>
        </header>

        <section>
          <h2 className="text-2xl font-semibold mb-4">文章列表</h2>
          {posts.length === 0 ? (
            <p className="text-muted-foreground">
              暂无文章，请在 <code>content/posts/</code> 目录下添加 Markdown 文件。
            </p>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="p-4 border rounded-lg hover:shadow-md transition"
                >
                  <h3 className="text-xl font-medium mb-2">{post.title}</h3>
                  {post.description && (
                    <p className="text-muted-foreground mb-2">
                      {post.description}
                    </p>
                  )}
                  {post.date && (
                    <p className="text-sm text-muted-foreground mb-2">
                      发布于：{post.date}
                    </p>
                  )}
                  <a
                    href={`/posts/${post.slug}`}
                    className="text-blue-600 hover:underline"
                  >
                    阅读更多 →
                  </a>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-2">文章列表</h1>
          <p className="text-muted-foreground">
            基于 Next.js + Obsidian 的智能博客
          </p>
        </header>

        <section>
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                暂无文章，请在 <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">content/posts/</code> 目录下添加 Markdown 文件。
              </p>
              <p className="text-sm text-muted-foreground">
                💡 使用 <a href="https://claude.ai/code" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Claude Code</a> 辅助写作，详见 <a href="https://github.com/Elion16/Elog/blob/main/WORKFLOW.md" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">写作工作流指南</a>
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="p-6 border rounded-lg hover:shadow-md transition"
                >
                  <h3 className="text-xl font-medium mb-2">{post.title}</h3>
                  {post.description && (
                    <p className="text-muted-foreground mb-2">
                      {post.description}
                    </p>
                  )}
                  {post.date && (
                    <p className="text-sm text-muted-foreground mb-3">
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

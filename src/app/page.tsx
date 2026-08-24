import Link from "next/link";

export default async function Home() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const posts = await response.json();

  const firstFivePosts = posts.slice(0, 5);

  return (
    <main className="container">
      <header className="header">
        <h1>My Simple Blog</h1>
        <p>A simple blog built with Next.js</p>
      </header>

      <section className="posts">
        {firstFivePosts.map((post) => (
          <article className="post-card" key={post.id}>
            <Link href={`/posts/${post.id}`}>
              <h2>{post.title}</h2>
            </Link>

            <p>{post.body}</p>

            <Link
              className="read-more"
              href={`/posts/${post.id}`}
            >
              Read More →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
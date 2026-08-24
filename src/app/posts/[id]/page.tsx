import Link from "next/link";

export default async function PostDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  const post = await response.json();

  return (
    <main className="container">
      <article className="post-details">
        <Link className="back-link" href="/">
          ← Back to Home
        </Link>

        <span className="post-number">
          Post #{post.id}
        </span>

        <h1>{post.title}</h1>

        <p>{post.body}</p>
      </article>
    </main>
  );
}
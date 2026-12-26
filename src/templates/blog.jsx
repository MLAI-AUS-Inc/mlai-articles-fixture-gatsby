import React from "react";
import { Link } from "gatsby";
import PostDate from "../post-date";
import "./blog.css";

export default function Blog({ pageContext: { posts } }) {
  return (
    <main className="blog">
      <Link to="/">Home</Link>
      <h1>Blog</h1>
      {posts.length === 0 && <p>No articles have been published yet.</p>}
      {posts.map(post => (
        <article key={post.url}>
          <h2><Link to={post.url}>{post.title}</Link></h2>
          <PostDate date={post.date} /> · {post.author}
          <p>{post.description}</p>
        </article>
      ))}
    </main>
  );
}

export const Head = () => <title>Blog | MLAI framework sandbox</title>;

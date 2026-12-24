import React from "react";
import { Link } from "gatsby";
import "./blog.css";

export default function Blog({ pageContext: { posts } }) {
  return (
    <main className="blog">
      <Link to="/">Home</Link>
      <h1>Blog</h1>
      {posts.length === 0 && <p>No articles have been published yet.</p>}
      {posts.map(({ url, title, date, description }) => (
        <article key={url}>
          <h2><Link to={url}>{title}</Link></h2>
          <time dateTime={date}>{date}</time>
          <p>{description}</p>
        </article>
      ))}
    </main>
  );
}

export const Head = () => <title>Blog</title>;

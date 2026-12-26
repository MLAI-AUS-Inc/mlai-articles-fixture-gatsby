import React from "react";
import { Link, withPrefix } from "gatsby";
import PostDate from "../post-date";
import "./blog.css";

export default function Article({ pageContext: { post } }) {
  const { author, cover } = post;
  return (
    <main className="blog">
      <Link to="/blog/">Blog</Link>
      <article>
        <header>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <div className="byline">
            {author.picture && <img src={author.picture} alt={author.name} width="52" />}
            <div>
              By {author.link ? <a href={author.link}>{author.name}</a> : author.name}
              {author.role && `, ${author.role}`}
              <br />
              <PostDate date={post.date} />
              {post.updated && <> · Updated <PostDate date={post.updated} /></>}
            </div>
          </div>
          {cover && (
            <figure>
              <img src={cover.url} alt={cover.alt} width={cover.width} height={cover.height} />
              {cover.caption && <figcaption>{cover.caption}</figcaption>}
            </figure>
          )}
        </header>
        <div dangerouslySetInnerHTML={{ __html: post.html }} />
        {author.bio && <footer><p>{author.bio}</p></footer>}
      </article>
    </main>
  );
}

export function Head({ pageContext: { post, url } }) {
  const canonical = new URL(withPrefix(url), "https://mlai-aus-inc.github.io").href;
  return (
    <>
      <title>{post.seoTitle || post.title}</title>
      <meta name="description" content={post.description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="article" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={post.title} />
      <meta property="og:description" content={post.description} />
      {post.cover && <meta property="og:image" content={new URL(post.cover.url, canonical).href} />}
    </>
  );
}

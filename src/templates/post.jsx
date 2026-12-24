import React from "react";
import { Link, withPrefix } from "gatsby";
import "./blog.css";

export default function Post({ pageContext: { post } }) {
  const { title, date, updated, author, image, topics, html } = post;
  // Only local media needs Gatsby's deployment prefix, not links in the prose.
  const body = html.replace(/(src|href)="(\/blog-media\/[^"]+)"/g,
    (_, attr, url) => `${attr}="${withPrefix(url)}"`);

  return (
    <main className="blog">
      <Link to="/blog/">Blog</Link>
      <article>
        <h1>{title}</h1>
        <p>
          <time dateTime={date}>{date}</time>
          {updated && <> · Updated <time dateTime={updated}>{updated}</time></>}
        </p>
        <div className="byline">
          {author.picture && <img src={withPrefix(author.picture)} alt="" width="56" />}
          <div>
            By {author.link ? <a href={author.link}>{author.name}</a> : author.name}
            {author.role && `, ${author.role}`}
            {author.bio && <div>{author.bio}</div>}
          </div>
        </div>
        {image && (
          <figure>
            <img src={withPrefix(image.url)} alt={image.alt} width={image.width} height={image.height} />
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        )}
        <div dangerouslySetInnerHTML={{ __html: body }} />
        {topics.length > 0 && <p>Topics: {topics.join(", ")}</p>}
      </article>
    </main>
  );
}

export function Head({ pageContext: { post } }) {
  const title = post.seoTitle || post.title;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={post.description} />
      <meta property="og:type" content="article" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={post.description} />
      {post.image && <meta property="og:image" content={`https://mlai-aus-inc.github.io${withPrefix(post.image.url)}`} />}
    </>
  );
}

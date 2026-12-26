const fs = require("node:fs");
const path = require("node:path");

exports.createPages = ({ actions: { createPage } }) => {
  const directory = path.join(__dirname, "content/blog");
  const files = fs.existsSync(directory) ? fs.readdirSync(directory) : [];
  const posts = [];

  for (const file of files.filter(name => name.endsWith(".json"))) {
    const post = JSON.parse(fs.readFileSync(path.join(directory, file), "utf8"));
    const url = `/blog/${path.basename(file, ".json")}/`;
    createPage({
      path: url,
      component: path.resolve("src/templates/article.jsx"),
      context: { post, url },
    });
    const { title, description, date, author } = post;
    posts.push({ url, title, description, date, author: author.name });
  }

  posts.sort((a, b) => b.date.localeCompare(a.date));
  createPage({
    path: "/blog/",
    component: path.resolve("src/templates/blog.jsx"),
    context: { posts },
  });
};

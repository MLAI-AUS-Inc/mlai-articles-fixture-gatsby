const fs = require("node:fs");
const path = require("node:path");

exports.createPages = ({ actions }) => {
  const directory = path.join(__dirname, "content/blog");
  const files = fs.existsSync(directory) ? fs.readdirSync(directory) : [];
  const posts = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;
    const post = JSON.parse(fs.readFileSync(path.join(directory, file), "utf8"));
    const url = `/blog/${path.basename(file, ".json")}/`;
    actions.createPage({
      path: url,
      component: require.resolve("./src/templates/post.jsx"),
      context: { post },
    });
    posts.push({ url, title: post.title, date: post.date, description: post.description });
  }

  posts.sort((a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url));
  actions.createPage({
    path: "/blog/",
    component: require.resolve("./src/templates/blog.jsx"),
    context: { posts },
  });
};

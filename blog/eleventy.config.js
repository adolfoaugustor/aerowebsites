import fs from "node:fs";
import path from "node:path";

const DOWNLOADS_DIR = "src/downloads";

function failPost(inputPath, reason) {
  throw new Error(`Post inválido (${inputPath}): ${reason}`);
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ [DOWNLOADS_DIR]: "downloads" });
  eleventyConfig.addPassthroughCopy({ "src/img": "img" });
  eleventyConfig.addPassthroughCopy({ "src/htaccess.txt": ".htaccess" });

  const isProductionBuild = process.env.ELEVENTY_RUN_MODE === "build";
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && isProductionBuild) return false;
  });

  eleventyConfig.addCollection("posts", (collectionApi) => {
    const posts = collectionApi.getFilteredByGlob("src/posts/*.md");
    for (const post of posts) {
      const { title, description, downloads = [] } = post.data;
      if (!title) failPost(post.inputPath, "falta 'title' no front matter");
      if (!description) failPost(post.inputPath, "falta 'description' no front matter");
      for (const download of downloads) {
        const downloadPath = path.join(DOWNLOADS_DIR, download.file ?? "");
        if (!download.file || !fs.existsSync(downloadPath)) {
          failPost(post.inputPath, `arquivo de download não encontrado: ${downloadPath}`);
        }
      }
    }
    return posts.sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addGlobalData("buildYear", () => new Date().getFullYear());

  eleventyConfig.addFilter("dateBr", (date) =>
    new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date)
  );
  eleventyConfig.addFilter("dateIso", (date) => date.toISOString().slice(0, 10));
  eleventyConfig.addFilter("absoluteUrl", (relativeUrl, siteUrl) => new URL(relativeUrl, siteUrl).href);
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));

  return {
    pathPrefix: "/blog/",
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}

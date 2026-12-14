import { IdAttributePlugin } from "@11ty/eleventy";
import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import { imageShortcode } from "./src/_11ty/imageShortcode.js";
import { eleventyImageOnRequestDuringServePlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  eleventyConfig.addPreprocessor("drafts", "*", (data, content) => {
    if (data.draft && process.env.ELEVENTY_ENV === "prod") {
      return false;
    }
  });

  eleventyConfig.addPlugin(eleventyImageTransformPlugin);
  eleventyConfig.addPlugin(eleventyImageOnRequestDuringServePlugin);
  eleventyConfig.addPlugin(eleventyNavigationPlugin);
    eleventyConfig.addPlugin(IdAttributePlugin, {
    // check for duplicate `id` attributes in application code?
    checkDuplicates: false,
  });

  eleventyConfig.addPassthroughCopy("./src/assets/fonts");
  eleventyConfig.addPassthroughCopy("./src/assets/images");
  eleventyConfig.addPassthroughCopy("./src/assets/files");
  eleventyConfig.addPassthroughCopy("./src/assets/main.js");
  eleventyConfig.addPassthroughCopy({"./src/assets/favicons": "/"});
  eleventyConfig.addPassthroughCopy("./src/assets/vendor/**/*.js");
  eleventyConfig.addPassthroughCopy("./src/assets/vendor/**/*.css");

  eleventyConfig.addLayoutAlias("base", "layout/base");

  imageShortcode(eleventyConfig);
}

export const config = {
  dir: {
    input: "src",
    output: "_site",
    includes: "_templates",
    data: "_data",
  },
};

import createMDX from "@next/mdx";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      [rehypePrettyCode, { theme: "github-dark", keepBackground: false }],
    ],
  },
});
export default withMDX({
  output: "export",
  trailingSlash: true,
  basePath: process.env.PAGES_BASE_PATH || "",
  images: { unoptimized: true },
  pageExtensions: ["js", "jsx", "ts", "tsx", "mdx"],
});

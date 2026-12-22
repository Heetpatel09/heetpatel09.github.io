import type { Config } from "@react-router/dev/config";
import { projectPreRenderPaths } from "./src/data/projects";

export default {
  appDirectory: "src",
  basename: "/",
  ssr: false,
  prerender: [
    "/",
    "/about",
    "/journey",
    "/projects",
    "/skills",
    "/credentials",
    "/explore",
    ...projectPreRenderPaths,
  ],
} satisfies Config;

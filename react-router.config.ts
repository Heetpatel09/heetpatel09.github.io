import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src",
  basename: "/",
  ssr: false,
  prerender: ["/"],
} satisfies Config;

import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("journey", "routes/journey.tsx"),
  route("projects", "routes/projects.tsx"),
  route("projects/:slug", "routes/project-detail.tsx"),
  route("skills", "routes/skills.tsx"),
  route("credentials", "routes/credentials.tsx"),
  route("explore", "routes/explore.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;

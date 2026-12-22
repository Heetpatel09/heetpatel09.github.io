import eslint from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import prettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";

const generatedIgnores = [
  "node_modules/",
  "build/",
  ".react-router/",
  ".github/",
  "coverage/",
  "dist/",
];

const typeScriptFiles = ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"];
const scopedStrictTypeChecked = tseslint.configs.strictTypeChecked.map((config) => ({
  ...config,
  files: config.files ?? typeScriptFiles,
}));

const reactRecommended = {
  ...react.configs.flat.recommended,
  files: ["src/**/*.{jsx,tsx}"],
  settings: {
    react: {
      version: "detect",
    },
  },
};

const reactJsxRuntime = {
  ...react.configs.flat["jsx-runtime"],
  files: ["src/**/*.{jsx,tsx}"],
};

const aliasAndRelativeRestricted = (patterns) => ({
  rules: {
    "no-restricted-imports": ["error", { patterns }],
  },
});

export default tseslint.config(
  { ignores: generatedIgnores },

  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  {
    files: typeScriptFiles,
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },

  eslint.configs.recommended,
  reactRecommended,
  reactJsxRuntime,
  ...scopedStrictTypeChecked,

  {
    files: typeScriptFiles,
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "@typescript-eslint/no-unsafe-assignment": "error",
      "@typescript-eslint/no-unsafe-member-access": "error",
      "@typescript-eslint/no-unsafe-argument": "error",
      "@typescript-eslint/no-unsafe-call": "error",
      "@typescript-eslint/no-unsafe-return": "error",
      "@typescript-eslint/no-non-null-assertion": "warn",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "no-unused-vars": "off",
    },
  },

  {
    files: ["src/**/*.{jsx,tsx}"],
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      "react/jsx-key": "error",
      "react/jsx-no-duplicate-props": "error",
      "react/jsx-no-undef": "error",
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-hooks/static-components": "off",
      "react-hooks/use-memo": "off",
      "react-hooks/void-use-memo": "off",
      "react-hooks/preserve-manual-memoization": "off",
      "react-hooks/incompatible-library": "off",
      "react-hooks/immutability": "off",
      "react-hooks/globals": "off",
      "react-hooks/refs": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/error-boundaries": "off",
      "react-hooks/purity": "off",
      "react-hooks/set-state-in-render": "off",
      "react-hooks/unsupported-syntax": "off",
      "react-hooks/config": "off",
      "react-hooks/gating": "off",
    },
  },

  {
    files: ["src/components/ui/**/*.{ts,tsx}", "src/components/shared/**/*.{ts,tsx}"],
    ...aliasAndRelativeRestricted([
      "@/features",
      "@/features/*",
      "@/pages",
      "@/pages/*",
      "@/root",
      "@/root.tsx",
      "@/routes",
      "@/routes/*",
      "@/routes.ts",
      "../features",
      "../features/*",
      "../pages",
      "../pages/*",
      "../root",
      "../root.tsx",
      "../routes",
      "../routes/*",
      "../routes.ts",
      "../../features",
      "../../features/*",
      "../../pages",
      "../../pages/*",
      "../../root",
      "../../root.tsx",
      "../../routes",
      "../../routes/*",
      "../../routes.ts",
      "../../../features",
      "../../../features/*",
      "../../../pages",
      "../../../pages/*",
      "../../../root",
      "../../../root.tsx",
      "../../../routes",
      "../../../routes/*",
      "../../../routes.ts",
    ]),
  },

  {
    files: ["src/components/layout/**/*.{ts,tsx}"],
    ...aliasAndRelativeRestricted([
      "@/pages",
      "@/pages/*",
      "@/root",
      "@/root.tsx",
      "@/routes",
      "@/routes/*",
      "@/routes.ts",
      "../pages",
      "../pages/*",
      "../root",
      "../root.tsx",
      "../routes",
      "../routes/*",
      "../routes.ts",
      "../../pages",
      "../../pages/*",
      "../../root",
      "../../root.tsx",
      "../../routes",
      "../../routes/*",
      "../../routes.ts",
      "../../../pages",
      "../../../pages/*",
      "../../../root",
      "../../../root.tsx",
      "../../../routes",
      "../../../routes/*",
      "../../../routes.ts",
    ]),
  },

  {
    files: ["src/features/**/*.{ts,tsx}"],
    ...aliasAndRelativeRestricted([
      "@/pages",
      "@/pages/*",
      "@/root",
      "@/root.tsx",
      "@/routes",
      "@/routes/*",
      "@/routes.ts",
      "../pages",
      "../pages/*",
      "../root",
      "../root.tsx",
      "../routes",
      "../routes/*",
      "../routes.ts",
      "../../pages",
      "../../pages/*",
      "../../root",
      "../../root.tsx",
      "../../routes",
      "../../routes/*",
      "../../routes.ts",
    ]),
  },

  {
    files: ["src/pages/**/*.{ts,tsx}"],
    ...aliasAndRelativeRestricted([
      "@/root",
      "@/root.tsx",
      "@/routes",
      "@/routes/*",
      "@/routes.ts",
      "../root",
      "../root.tsx",
      "../routes",
      "../routes/*",
      "../routes.ts",
      "../../root",
      "../../root.tsx",
      "../../routes",
      "../../routes/*",
      "../../routes.ts",
    ]),
  },

  {
    files: ["src/data/**/*.{ts,tsx}"],
    ...aliasAndRelativeRestricted([
      "@/components",
      "@/components/*",
      "@/features",
      "@/features/*",
      "@/pages",
      "@/pages/*",
      "@/root",
      "@/root.tsx",
      "@/routes",
      "@/routes/*",
      "@/routes.ts",
      "../components",
      "../components/*",
      "../features",
      "../features/*",
      "../pages",
      "../pages/*",
      "../root",
      "../root.tsx",
      "../routes",
      "../routes/*",
      "../routes.ts",
    ]),
  },

  {
    files: ["src/utils/**/*.{ts,tsx}"],
    ...aliasAndRelativeRestricted([
      "@/components",
      "@/components/*",
      "@/features",
      "@/features/*",
      "@/pages",
      "@/pages/*",
      "@/root",
      "@/root.tsx",
      "@/routes",
      "@/routes/*",
      "@/routes.ts",
    ]),
  },

  {
    files: ["src/hooks/**/*.{ts,tsx}", "src/contexts/**/*.{ts,tsx}"],
    ...aliasAndRelativeRestricted([
      "@/pages",
      "@/pages/*",
      "@/root",
      "@/root.tsx",
      "@/routes",
      "@/routes/*",
      "@/routes.ts",
      "../pages",
      "../pages/*",
      "../root",
      "../root.tsx",
      "../routes",
      "../routes/*",
      "../routes.ts",
    ]),
  },

  {
    files: ["src/types/**/*.{ts,tsx}"],
    ...aliasAndRelativeRestricted([
      "@/components",
      "@/components/*",
      "@/features",
      "@/features/*",
      "@/pages",
      "@/pages/*",
      "@/root",
      "@/root.tsx",
      "@/routes",
      "@/routes/*",
      "@/routes.ts",
    ]),
  },

  {
    files: ["vite.config.ts", "react-router.config.ts", "eslint.config.mjs"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  prettier,
);

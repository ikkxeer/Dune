import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    // The render loop of a WebGL scene mutates three.js objects and shared uniforms every frame by design,
    // and builds procedural geometry with Math.random(): the React Compiler purity rules do not apply there.
    files: ["src/three/**/*.{ts,tsx}"],
    rules: {
      "react-hooks/immutability": "off",
      "react-hooks/purity": "off",
    },
  },
  {
    ignores: [".next/**", "node_modules/**", "out/**", "test-results/**", "playwright-report/**", "next-env.d.ts"],
  },
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      // R3F declarative JSX props (position, args, attach…) are not DOM attributes.
      "react/no-unknown-property": "off",
    },
  },
];

export default config;

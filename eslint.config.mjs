import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextTypescript from "eslint-config-next/typescript";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettierRecommended from "eslint-plugin-prettier/recommended";

export default defineConfig([
    js.configs.recommended,
    ...nextVitals,
    ...nextTypescript,
    prettierRecommended,
    {
        rules: {
            "sort-imports": "error"
        }
    },
    globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"])
]);

import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
	globalIgnores(["public"]),
	{
		files: ["**/*.{js,jsx}"],
		extends: [
			js.configs.recommended,
			reactHooks.configs["recommended-latest"],
			reactRefresh.configs.vite,
		],
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
			parserOptions: {
				ecmaVersion: "latest",
				ecmaFeatures: { jsx: true },
				sourceType: "module",
			},
		},
		settings: {
			"import/resolver": {
				alias: [
					["@src", "./src"],
					["@layout", "./src/layout"],
					["@graphql", "./src/graphql"],
					["@quintara.ai/components", "./src/components"],
					["@containers", "./src/containers"],
					["@modules", "./src/modules"],
					["@assets", "./src/assets"],
					["@storage", "./src/storage"],
					["@services", "./src/services"],
					["@constants", "./src/constants"],
					["@widgets", "./src/widgets"],
					["@static", "./static"],
					["@hooks", "./src/hooks"],
					["@utils", "./src/utils"],
				],
			},
		},
		rules: {
			"no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }],
		},
	},
]);

const dotenv = require("dotenv");
dotenv.config({
	path: `.env`,
});

// Variables de entorno con valores por defecto (seguridad y flexibilidad)
const {
	PATH_PREFIX,
	SITE_TITLE,
	AGENCY_NAME,
	AUTHOR,
	SITE_DESCRIPTION,
	BASE_DOMAIN,
	KEYWORDS,
	SITE_IMAGE,
	CLARITY_ID,
	ROBOTS_POLICY,
	THEME_BG,
	THEME_TEXT,
	GOOGLE_SITE_VERIFICATION,
} = process.env;

const ROBOTS_DIRECTIVE = ROBOTS_POLICY === "disallow" ? "disallow" : "allow";

// Configuración centralizada para fácil mantenimiento
const siteMetadata = {
	typeContent: "landingPage",
	title: SITE_TITLE,
	agencyName: AGENCY_NAME,
	description: SITE_DESCRIPTION,
	siteUrl: `${BASE_DOMAIN}${PATH_PREFIX}`,
	siteVerification: GOOGLE_SITE_VERIFICATION || "",
	author: AUTHOR,
	image: SITE_IMAGE,
	keywords: KEYWORDS?.split(",") || ["Ruba"],
	llms: "/llms.txt",
	schemaMD: "/schema.md",
	schemaJson: "/api/schema.json",
};

const plugins = [
	// Plugins básicos sin configuración
	"gatsby-plugin-sass",
	"gatsby-plugin-no-sourcemaps",
	"gatsby-plugin-styled-components",

	// Plugin de Manifest con configuración
	{
		resolve: "gatsby-plugin-manifest",
		options: {
			icon: SITE_IMAGE,
			display: "minimal-ui",
			start_url: "/",
			short_name: "Ruba",
			name: "Ruba",
			background_color: THEME_BG,
			theme_color: THEME_TEXT,
		},
	},
	// Configuracion de clarity
	{
		resolve: `gatsby-plugin-clarity`,
		options: {
			clarity_project_id: CLARITY_ID,
			enable_on_dev_env: false,
		},
	},
	// Configuración de seguridad y rendimiento
	{
		resolve: "gatsby-plugin-preconnect",
		options: {
			domains: [
				"https://www.google-analytics.com",
				"https://www.googletagmanager.com",
				"https://fonts.googleapis.com",
				"https://fonts.gstatic.com",
			],
		},
	},
	{
		resolve: "gatsby-plugin-remove-console",
		options: {
			exclude: ["error", "info", "warn"],
		},
	},

	// Configuración dinámica de robots.txt
	{
		resolve: "gatsby-plugin-robots-txt",
		options: {
			host: siteMetadata.siteUrl,
			sitemap: `${siteMetadata.siteUrl}/sitemap.xml`,
			policy: [
				{
					userAgent: "*",
					[ROBOTS_DIRECTIVE]: "/",
					allow: ["/api/schema.json", "/schema.md", "/llms.txt", "/sitemap.xml"],
				},
			],
		},
	},

	// Configuración de servidor, no tocar esto ya funciona en prod
	{
		resolve: "gatsby-plugin-htaccess",
		options: {
			https: true,
			www: false,
			SymLinksIfOwnerMatch: true,
			host: "",
			ErrorDocument: `
			# Establecer index.html como archivo predeterminado
    		DirectoryIndex index.html
			ErrorDocument 401 /error_pages/401.html
			ErrorDocument 404 /error_pages/404.html
			ErrorDocument 500 /error_pages/500.html
			`,
			custom: `
			<IfModule mod_headers.c>
				Header always set Strict-Transport-Security "max-age=31536000; preload"
			</IfModule>
			# Reglas personalizadas de caché
			<FilesMatch "\\.(js|css|png|jpg|jpeg|webp|svg|woff|woff2|ttf|eot)$">
				Header set Cache-Control "public, max-age=31536000, immutable"
			</FilesMatch>
			<FilesMatch "\\.(html)$">
				Header set Cache-Control "no-cache"
			</FilesMatch>
			<FilesMatch "\\.(json|md|txt|xml)$">
				Header set Cache-Control "no-cache"
			</FilesMatch>
			`,
		},
	},
];

// Exportación principal
module.exports = {
	pathPrefix: PATH_PREFIX,
	trailingSlash: "never",
	siteMetadata,
	plugins,
};

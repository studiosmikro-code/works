import React from "react";

// gatsby-ssr.js
export const onRenderBody = ({ setHtmlAttributes, setHeadComponents }) => {
	setHtmlAttributes({
		lang: "es",
		title: process.env.GATSBY_SITE_NAME || "Ruba",
		"data-agency": "https://digitalbooting.com",
	});

	setHeadComponents([
		<link key="fonts-preconnect-googleapis" rel="preconnect" href="https://fonts.googleapis.com" />,
		<link
			key="fonts-preconnect-gstatic"
			rel="preconnect"
			href="https://fonts.gstatic.com"
			crossOrigin="anonymous"
		/>,
		<link
			key="fonts-lato"
			rel="stylesheet"
			href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap"
		/>,
	]);
};

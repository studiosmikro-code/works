const path = require("path");
const dotenv = require("dotenv");
dotenv.config();

exports.onCreateWebpackConfig = ({ actions }) => {
	actions.setWebpackConfig({
		resolve: {
			alias: {
				// Forzar que el paquete linkeado use la misma instancia de estas dependencias
				// react: path.resolve(__dirname, "node_modules/react"),
				// "react-dom": path.resolve(__dirname, "node_modules/react-dom"),
				// "styled-components": path.resolve(__dirname, "node_modules/styled-components"),
				// Alias para imports relativos
				"@static": path.resolve(__dirname, "static"),
				"@src": path.resolve(__dirname, "src"),
				"@layout": path.resolve(__dirname, "src/layout"),
				"@components": path.resolve(__dirname, "src/components"),
				"@containers": path.resolve(__dirname, "src/containers"),
				"@modules": path.resolve(__dirname, "src/modules"),
				"@widgets": path.resolve(__dirname, "src/widgets"),
				"@assets": path.resolve(__dirname, "src/assets"),
				"@storage": path.resolve(__dirname, "src/storage"),
				"@services": path.resolve(__dirname, "src/services"),
				"@constants": path.resolve(__dirname, "src/constants"),
				"@hooks": path.resolve(__dirname, "src/hooks"),
				"@utils": path.resolve(__dirname, "src/utils"),
				"@graphql": path.resolve(__dirname, "src/graphql"),
			},
		}
	});
};

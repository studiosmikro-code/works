# Ruba - Landing Page Estática

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)](https://reactjs.org/)
[![Gatsby](https://img.shields.io/badge/Gatsby-5.15.0-663399?logo=gatsby)](https://www.gatsbyjs.com/)
[![Styled Components](https://img.shields.io/badge/Styled_Components-6.1.19-DB7093?logo=styled-components)](https://styled-components.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Landing page estática generada con Gatsby.js para proyectos residenciales. El sitio utiliza un sistema modular de schemas con auto-bundling para facilitar actualizaciones y mantenimiento.

> **Versión Actual:** 1.0.2 | **Última Actualización:** Octubre 2025

## 📑 Tabla de Contenidos

- [🏠 Características Principales](#-características-principales)
- [⚡ Quick Start](#-quick-start)
- [📄 Sistema de Contenido Estático](#-sistema-de-contenido-estático)
    - [Arquitectura de Schemas Modulares](#-arquitectura-de-schemas-modulares)
    - [Sistema de Auto-Bundling](#️-sistema-de-auto-bundling)
    - [Agregar Nuevo Schema](#-agregar-nuevo-schema)
- [🛠️ Stack Tecnológico](#️-stack-tecnológico)
- [📦 Estructura del Proyecto](#-estructura-del-proyecto)
- [📦 NPM Scripts](#-npm-scripts)
- [💻 Instalación y Configuración](#-instalación-y-configuración)
- [🚀 Optimizaciones Realizadas](#-optimizaciones-realizadas-2025)
- [🔍 SEO](#-seo)
- [🐛 Troubleshooting](#-troubleshooting)
- [📝 Changelog](#-changelog)
- [🔗 Enlaces Útiles](#-enlaces-útiles)

---

## 🏠 Características Principales

- **Sitio Estático**: Generado con Gatsby para máximo rendimiento
- **Gestión de Contenido**: Sistema modular de schemas con auto-bundling
- **Optimización SEO**: Meta tags, sitemap auto-generado y estructura optimizada
- **Responsive Design**: Adaptable a todos los dispositivos
- **Configuración Flexible**: Sistema de configuración por ambiente
- **Hot-reload en Producción**: Actualización de contenido sin recompilar

## ⚡ Quick Start

```bash
# 1. Instalar dependencias
yarn install

# 2. Iniciar desarrollo
yarn start

# 3. Build de producción
yarn project:publish
```

### 📌 Comandos Más Usados

| Comando                | Descripción                             |
| ---------------------- | --------------------------------------- |
| `yarn start`           | Servidor de desarrollo (localhost:8000) |
| `yarn schemas:bundle`  | Bundlea schemas modulares               |
| `yarn schemas:watch`   | Watch mode para schemas                 |
| `yarn build`           | Build de producción                     |
| `yarn project:publish` | Build completo con limpieza             |
| `yarn clean`           | Limpia caché de Gatsby                  |

---

## 📄 Sistema de Contenido Estático

El sitio utiliza un **sistema modular de schemas** con auto-bundling para gestionar el contenido de forma escalable y mantenible.

### 🎯 Arquitectura de Schemas Modulares

```
static/api/
├── schemas/              # 📁 Schemas modulares (desarrollo)
│   ├── _manifest.json    # Índice de schemas a bundlear
│   ├── navbar.json       # Configuración de navegación
│   ├── footer.json       # Configuración de footer
│   ├── hero.json         # Configuración de hero
│   ├── forms.json        # Configuración de formularios
│   ├── actions.json      # Configuración de acciones
│   └── features.json     # Configuración de features
│
├── schema.json           # 🚀 Bundle generado (producción)
├── config.json           # Configuraciones generales
├── contact.json          # Información de contacto
└── gallery.json          # Configuración de galería
```

### ⚙️ Sistema de Auto-Bundling

El proyecto incluye un script que **fusiona automáticamente** todos los schemas modulares en un único archivo `schema.json`:

```bash
# Bundlear schemas manualmente
yarn schemas:bundle

# Watch mode (auto-bundling en desarrollo)
yarn schemas:watch
```

**Proceso:**

1. Los schemas modulares se mantienen separados en `static/api/schemas/`
2. Durante el build, `scripts/schemas.js` los fusiona en `schema.json`
3. El frontend consume el bundle único (1 sola llamada HTTP)
4. Hot-reload preservado en producción

### 📝 Manifest de Schemas (`static/api/schemas/_manifest.json`)

```json
{
	"version": 1.0,
	"schemas": [
		"navbar.json",
		"footer.json",
		"hero.json",
		"forms.json",
		"actions.json",
		"features.json"
	]
}
```

### 📦 Ejemplo de Schema Modular (`static/api/schemas/navbar.json`)

```json
{
	"navbar": {
		"type": "v1",
		"enabled": true,
		"logo": "assets/brand/logo.svg",
		"menuItems": [
			{ "label": "Nosotros", "url": "#about" },
			{ "label": "Modelos", "url": "#models" },
			{ "label": "Contacto", "url": "#contact" }
		]
	}
}
```

### 🔄 Agregar Nuevo Schema

1. **Crear archivo** en `static/api/schemas/mi-schema.json`:

```json
{
	"miSchema": {
		"enabled": true,
		"title": "Mi Título",
		"data": []
	}
}
```

2. **Actualizar manifest** en `static/api/schemas/_manifest.json`:

```json
{
	"schemas": [
		"navbar.json",
		"footer.json",
		"mi-schema.json" // ← Agregar aquí
	]
}
```

3. **Ejecutar bundling**:

```bash
yarn schemas:bundle
```

4. **Consumir en componente**:

```javascript
import { useSchema } from "@hooks";

const MiComponente = () => {
	const [loaded, miSchema] = useSchema("miSchema");
	return <div>{miSchema.title}</div>;
};
```

### Beneficios del Sistema

- **Modularidad**: Schemas organizados por responsabilidad
- **Escalabilidad**: Fácil agregar nuevos schemas sin modificar otros
- **Mantenibilidad**: Mejor organización del código y contenido
- **Performance**: Una sola llamada HTTP en producción
- **Hot-reload**: Cambios en producción sin recompilar
- **Developer Experience**: Sistema de watch para desarrollo
- **Separación de Responsabilidades**: Contenido independiente del código
- **Control de Versiones**: Seguimiento de cambios por schema
- **SEO Optimizado**: Datos estructurados para mejor indexación

### Uso del Sistema

1. Los schemas modulares se mantienen en `static/api/schemas/`
2. Durante el build, se fusionan en un único `schema.json`
3. El frontend hace una sola llamada HTTP al bundle
4. Hot-reload en producción: editar `schema.json` directamente
5. En desarrollo: editar schemas modulares + auto-bundling

## 🛠️ Stack Tecnológico

### Frontend

- **React 18.3.1** - Última versión estable de React 18
- **Gatsby 5.15.0** - Generador de sitios estáticos
- **Styled Components 6.1.19** - CSS-in-JS con soporte React 19
- **DBGrid 4.0.95** - Sistema de grid y breakpoints
- **Framer Motion 12.23.24** - Animaciones y transiciones
- **SASS 1.93.2** - Preprocesador CSS
- **Iconoir React 7.11.0** - Librería de iconos
- **Lucide React 0.545.0** - Iconos adicionales

### Build Tools & Scripts

- **Node.js >= 18** - Runtime de JavaScript
- **Yarn** - Gestor de paquetes
- **Nodemon 3.1.10** - Watch mode para schemas
- **Prettier 3.6.2** - Formateador de código
- **ESLint 9.37.0** - Linter de JavaScript

#### Guías de Implementación

1. **Tipografía**
    - Títulos principales: 2.2rem, weight 300, letter-spacing 1.2px
    - Texto de menú: 13px, weight 500, letter-spacing 0.8px
    - Texto general: 14px, weight 400

2. **Espaciado**
    - Padding vertical: 10px (compacto), 20px (normal)
    - Gaps: 8px (mínimo), 15-18px (normal), 32px+ (secciones)
    - Márgenes: 12px entre elementos relacionados

3. **Interacciones**
    - Transiciones: all 0.2s ease
    - Hover en enlaces: color $secondary
    - Hover en iconos: translateY(-1px)
    - Subrayados: height 1px, color $secondary

4. **SVGs e Iconos**
    - Tamaño estándar: 18px
    - Color social icons: $accent
    - Mantener viewBox="0 0 24 24"
    - Usar fill="currentColor" cuando sea necesario

### Componentes Reutilizables

#### Básicos

- **Box**: Contenedor básico con estilos flexibles
- **Center**: Componente para centrar contenido
- **Container**: Contenedor responsive con breakpoints
- **Text**: Componente tipográfico configurable
- **Title**: Componente para títulos con diferentes niveles

#### UI/UX

- **Alert**: Sistema de alertas y notificaciones
- **Button**: Botones estilizados
- **ButtonIcon**: Botones con iconos
- **Modal**: Sistema de modales
- **Loading**: Indicadores de carga
- **Viewer**: Visualizador de contenido

## 📦 Estructura del Proyecto

```
ruba-react-template/
├── scripts/                    # 🆕 Scripts de automatización
│   ├── schemas.js              # Bundling de schemas modulares
│   └── sitemap.js              # Generación de sitemap.xml
│
├── static/
│   ├── api/
│   │   ├── schemas/            # 🆕 Schemas modulares
│   │   │   ├── _manifest.json  # Índice de schemas
│   │   │   ├── navbar.json
│   │   │   ├── footer.json
│   │   │   ├── hero.json
│   │   │   ├── forms.json
│   │   │   ├── actions.json
│   │   │   └── features.json
│   │   ├── schema.json         # Bundle generado
│   │   ├── config.json
│   │   ├── contact.json
│   │   └── gallery.json
│   └── assets/                 # Recursos estáticos
│
├── src/
│   ├── assets/                 # Recursos del proyecto
│   ├── components/             # Componentes base reutilizables
│   │   ├── Alert/
│   │   ├── Button/
│   │   ├── Flex/
│   │   ├── Input/
│   │   ├── Modal/
│   │   └── ...
│   ├── constants/              # Configuraciones y constantes
│   ├── hooks/                  # Custom hooks
│   │   ├── useAllSchemas.js   # Carga todos los schemas
│   │   ├── useSchema.js       # Hook para schemas individuales
│   │   └── useGallery.js
│   ├── layout/                 # Componentes de layout
│   ├── modules/                # Módulos de la aplicación
│   │   ├── Seo/               # SEO optimizado
│   │   ├── FloatingActions/   # Acciones flotantes
│   │   ├── Popup/
│   │   └── ...
│   ├── widgets/                # Widgets reutilizables
│   │   ├── Navbar/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   └── ...
│   ├── pages/                  # Páginas de Gatsby
│   ├── scss/                   # Estilos globales SCSS
│   ├── services/               # Servicios de API
│   ├── storage/                # Context y state management
│   └── utils/                  # Utilidades y helpers
│
├── gatsby-node.js              # Configuración de Gatsby
├── gatsby-config.js
├── gatsby-browser.js
└── package.json
```

## 🤖 Generación de Componentes con IA

El proyecto utiliza IA para generar componentes a partir de diseños de Figma.

### Proceso de Generación

1. **Análisis de Diseño**
    - Extracción de estilos y estructura del Figma
    - Identificación de componentes y patrones
    - Análisis de responsividad

2. **Generación de Módulos**
    - Creación automática de estructura de carpetas
    - Generación de componentes React
    - Implementación de estilos con styled-components

3. **Módulos Principales**
    - **Hero**: Banner principal con mensaje clave
    - **Features**: Grid de características destacadas
    - **Models**: Showcase de modelos de casas
    - **Gallery**: Galería de imágenes interactiva
    - **Benefits**: Lista de beneficios del proyecto
    - **Location**: Mapa interactivo y ubicación
    - **Contact**: Formulario de contacto integrado

### Estructura de Módulos

Cada módulo generado sigue una estructura consistente:

```
ModuleName/
├── index.js          # Componente principal
├── styles.js         # Estilos con styled-components
├── components/       # Sub-componentes específicos
└── constants.js      # Constantes del módulo
```

#### Ejemplo de Implementación (Hero)

```javascript
// index.js
import React from "react";
import { Container, Flex, Text } from "@quintara.ai/ui/components";
import { TopBar, NavBar, Logo, MenuLink, SocialIcons } from "./styles";

const Hero = () => {
	return (
		<header>
			<TopBar>
				<Container>
					<Flex justify="between" items="center">
						<Flex items="center" $gap={8}>
							<Text color="$primary">(664) 487 81 00</Text>
						</Flex>
						<SocialIcons>
							{/* Iconos de redes sociales */}
						</SocialIcons>
					</Flex>
				</Container>
			</TopBar>
			<NavBar>
				<Container>
					<Flex justify="between" items="center">
						<Logo href="/">
							<span>TOSSA</span>
							<small>residencial</small>
						</Logo>
						<Navigation items={menuItems} />
					</Flex>
				</Container>
			</NavBar>
		</header>
	);
};

// styles.js
import styled from "styled-components";

export const TopBar = styled.div`
	width: 100%;
	padding: 10px 0;
	background-color: $light;
	border-bottom: 1px solid #eaeaea;
`;

export const Logo = styled.a`
	font-family: "Arial", sans-serif;
	text-decoration: none;
	display: flex;
	align-items: baseline;

	span {
		font-size: 2.2rem;
		font-weight: 300;
		color: $primary;
		letter-spacing: 1.2px;
	}

	small {
		font-size: 0.85rem;
		margin-left: 12px;
		color: #666;
		letter-spacing: 0.8px;
	}
`;
```

### Integración con Schema

Los módulos generados consumen datos del schema.json:

```javascript
// Ejemplo de módulo Hero
const Hero = () => {
	const { hero } = useSchema();
	return (
		<HeroContainer>
			<HeroTitle>{hero.title}</HeroTitle>
			<HeroSubtitle>{hero.subtitle}</HeroSubtitle>
			<CTAButton>{hero.ctaText}</CTAButton>
		</HeroContainer>
	);
};
```

## 🎨 Paleta de Colores

```scss
// Colores principales
$primary: #1f586b; // Azul principal - Textos y elementos principales
$secondary: #39798e; // Azul secundario - Hovers e interacciones
$accent: #bc8f72; // Acento cálido - CTAs y destacados
$light: #f0eeee; // Fondo claro - Backgrounds y separadores
```

## 🧩 Componentes Principales Actualizados

### Hero

- Banner principal con navegación y CTA
- TopBar con información de contacto y redes sociales
- Menú de navegación con logo
- Sección hero con imagen de fondo y texto central

### FloatingInfo

- Sección flotante con información destacada
- Stack de imágenes superpuestas
- CTA para contacto
- Diseño adaptativo

### Models

- Selector de modelos por tabs
- Visualización de planos
- Lista de características
- Área de construcción y detalles

### Benefits

- Grid de beneficios con iconos
- Animaciones hover
- Diseño responsivo de 5 a 2 columnas
- Iconos con bordes circulares

### Gallery

- Grid de imágenes 3x2
- Efecto hover con escala
- Sección de YouTube
- CTA para descargar brochure

### Location

- Banner de tour virtual
- Información de ubicación
- Mapa integrado
- CTA para Google Maps

### Register

- Formulario de contacto
- Validación de campos
- Diseño sobre imagen de fondo
- Efecto de transparencia

### Footer

- Grid de 4 columnas
- Logos e información corporativa
- Enlaces y redes sociales
- Badge de "Recomienda y Gana"

## 🛠️ Componentes Utilitarios

### WhatsApp

- Botón flotante fijo
- Modal de contacto
- Integración con API de WhatsApp
- Mensaje personalizado

### Popup

- Sistema de avisos
- Privacidad y cookies
- Promociones
- Mensajes del sistema

## 📱 Responsive Design

- Mobile First
- Breakpoints principales:
    ```scss
    --db-breakpoint-m: 320px; // Móvil
    --db-breakpoint-tb: 765px; // Tablet
    --db-breakpoint-l: 1020px; // Laptop
    --db-breakpoint-d: 1360px; // Desktop
    --db-breakpoint-hd: 1430px; // HD
    --db-breakpoint-w: 1910px; // Wide
    ```

## 🔄 Sistema de Estado

- Context API para estado global
- Schema centralizado
- Caché de sesión
- Sistema de eventos

## 📦 NPM Scripts

```json
{
	"scripts": {
		// Desarrollo
		"start": "yarn schemas:bundle && gatsby develop --host 0.0.0.0",
		"develop": "yarn schemas:bundle && gatsby develop",

		// Schemas
		"schemas:bundle": "node scripts/schemas.js",
		"schemas:watch": "nodemon --watch static/api/schemas -e json --exec yarn schemas:bundle",

		// Build & Deploy
		"build": "yarn schemas:bundle && yarn build:sitemap && gatsby build",
		"project:publish": "yarn clean && yarn schemas:bundle && yarn build:sitemap && gatsby build --prefix-paths",
		"build:sitemap": "node scripts/sitemap.js",

		// Utilidades
		"clean": "gatsby clean",
		"serve": "yarn schemas:bundle && gatsby serve --prefix-paths",
		"format": "prettier --write \"**/*.{js,jsx,json,md}\""
	}
}
```

### Scripts Explicados

#### Desarrollo

- **`start`**: Inicia servidor de desarrollo con auto-bundling de schemas
- **`develop`**: Alias de start sin host 0.0.0.0
- **`schemas:watch`**: Watch mode para schemas (auto-bundling en cada cambio)

#### Schemas

- **`schemas:bundle`**: Fusiona schemas modulares en `schema.json`
- Script automático ejecutado antes de cada build/start

#### Build & Deploy

- **`build`**: Build de producción con schemas y sitemap
- **`project:publish`**: Build completo con limpieza previa y prefix-paths
- **`build:sitemap`**: Genera sitemap.xml automáticamente

#### Utilidades

- **`clean`**: Limpia caché y archivos temporales de Gatsby
- **`serve`**: Sirve build de producción localmente
- **`format`**: Formatea código con Prettier

## 🔍 SEO

- Meta tags optimizados
- Open Graph
- Twitter Cards
- Schema.org
- Canonical URLs
- **Sitemap.xml auto-generado** con `scripts/sitemap.js`

## 🚀 Optimizaciones Realizadas (2025)

### Reorganización de Dependencias

El proyecto ha sido optimizado con una mejor separación entre dependencias de runtime y desarrollo:

**Runtime Dependencies (15 paquetes)**

- React, React DOM, Styled Components
- Librerías UI: Framer Motion, Iconoir, Lucide
- Utilidades: lodash, uuid, crypto-js, js-cookie
- DBGrid para sistema de estilos

**DevDependencies (26 paquetes)**

- Gatsby y todos sus plugins
- Herramientas de desarrollo: ESLint, Prettier, Nodemon
- Compiladores: Babel, SASS
- Scripts de automatización

**Beneficios:**

- ✅ Instalaciones más rápidas en producción
- ✅ Bundle más limpio sin dependencias innecesarias
- ✅ Mejor semántica y organización

### Eliminación de Dependencias Innecesarias

Se eliminaron 3 paquetes que no se utilizaban:

- ❌ `global` - No se usaba en ningún archivo
- ❌ `os-browserify` - Fallback deshabilitado en Gatsby
- ❌ `crypto-browserify` - Fallback deshabilitado en Gatsby

### Simplificación de gatsby-node.js

Se eliminaron todos los fallbacks innecesarios de Webpack 5, reduciendo la configuración a lo esencial:

```javascript
// Antes: 8 fallbacks configurados
fallback: {
  crypto: false,
  os: false,
  path: false,
  util: false,
  fs: false,
  constants: false,
  stream: false,
  assert: false
}

// Después: Eliminados (Webpack 5 los excluye por defecto)
// Código más limpio y moderno
```

### Sistema de Schemas Modulares

**Antes:**

- 1 archivo `schema.json` monolítico de 6.9KB
- Difícil mantenimiento y edición
- 12+ responsabilidades mezcladas

**Después:**

- 6 archivos modulares organizados por responsabilidad
- Auto-bundling automático en build
- Watch mode para desarrollo
- Mejor separación de código

### Actualizaciones de Dependencias

24 paquetes actualizados a sus últimas versiones estables:

- React 18.0.0 → 18.3.1 (última de React 18)
- Gatsby 5.14.1 → 5.15.0
- styled-components 6.1.16 → 6.1.19 (fix React 19)
- sass 1.86.1 → 1.93.2
- uuid 11.1.0 → 13.0.0
- Y 19 paquetes más...

## 🔄 CI/CD

- GitHub Actions
- Deploy automático
- Pruebas de lighthouse
- Validación de esquema

## 📱 PWA

- Service Worker
- Manifest
- Icons
- Offline support

## 📈 Analytics

- Google Analytics
- Tag Manager
- Eventos personalizados
- Tracking de conversiones

## 🔒 Seguridad

- Headers HTTP
- CSP
- CORS
- XSS Protection

## 📝 Convenciones de Código

```javascript
// Nombrado de componentes
const ComponentName = () => {};

// Estilos
const StyledComponent = styled.div``;

// Hooks
const useCustomHook = () => {};

// Constantes
const CONSTANT_NAME = "";
```

## 💻 Requisitos de Desarrollo

- **Node.js >= 18** (recomendado 18.x o superior)
- **Yarn** (recomendado) o npm
- **Gatsby CLI** (opcional): `npm install -g gatsby-cli`

## 🛠️ Instalación y Configuración

### 1️⃣ Clonar el Repositorio

```bash
git clone [url-repositorio]
cd ruba-react-template
```

### 2️⃣ Instalar Dependencias

```bash
yarn install
# o
npm install
```

**Nota:** El proyecto usa Yarn por defecto. Se recomienda su uso para mejor consistencia.

### 3️⃣ Configurar Variables de Entorno

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus configuraciones:

```env
GATSBY_APP_NAME="Mi Proyecto"
GATSBY_BASE_URL="https://miproyecto.com"
GATSBY_PATH_PREFIX=""
GATSBY_API_SCHEMA="./api/schema.json"
# ... más variables
```

### 4️⃣ Iniciar Servidor de Desarrollo

```bash
yarn start
# o
yarn develop
```

El servidor estará disponible en:

- **Local:** http://localhost:8000
- **Network:** http://0.0.0.0:8000

**Características en modo desarrollo:**

- ✅ Auto-bundling de schemas
- ✅ Hot-reload automático
- ✅ Error overlay
- ✅ GraphQL Playground: http://localhost:8000/\_\_\_graphql

### 5️⃣ Watch Mode para Schemas (Opcional)

Si trabajas frecuentemente con schemas, puedes usar el watch mode:

```bash
# Terminal 1: Watch de schemas
yarn schemas:watch

# Terminal 2: Gatsby dev
yarn develop
```

### 6️⃣ Construir para Producción

```bash
# Build básico
yarn build

# Build completo (recomendado)
yarn project:publish
```

**El build incluye:**

1. Limpieza de caché (`gatsby clean`)
2. Bundling de schemas
3. Generación de sitemap
4. Build de Gatsby con prefix-paths

### 7️⃣ Probar Build Localmente

```bash
yarn serve
```

Servidor de producción en: http://localhost:9000

### 8️⃣ Actualizar Dependencias (Opcional)

```bash
# Ver actualizaciones disponibles
yarn outdated

# Actualizar todo excepto React
ncu -u --reject react,react-dom
yarn install
```

## 📝 Flujo de Trabajo con IA

### Proceso de Desarrollo

1. **Diseño en Figma**
    - Crear diseños detallados y componentes
    - Establecer sistema de diseño (colores, tipografía, espaciados)
    - Documentar interacciones y estados

2. **Generación de Código**
    - La IA analiza los diseños de Figma
    - Genera estructura de módulos y componentes
    - Implementa estilos y responsividad
    - Integra con schema.json para contenido dinámico

3. **Revisión y Ajustes**
    - Verificar fidelidad con el diseño
    - Optimizar rendimiento y accesibilidad
    - Ajustar interacciones y animaciones
    - Validar responsividad en diferentes dispositivos

### Mejores Prácticas

#### Desarrollo

- **Componentes**: Mantener componentes generados sin modificaciones directas
- **Estilos**: Usar variables de tema para consistencia
- **Props**: Documentar props generados por IA
- **Testing**: Verificar comportamiento responsive
- **Performance**: Optimizar imágenes y lazy loading

#### Control de Versiones

- Commits por módulo generado
- Documentar cambios post-generación
- Mantener historial de versiones de diseño
- Separar lógica de negocio de componentes UI

### Mantenimiento

1. **Actualizaciones de Diseño**
    - Actualizar diseños en Figma
    - Regenerar componentes afectados
    - Validar integridad del sistema

2. **Gestión de Contenido**
    - Actualizar schema.json según necesidades
    - Verificar renderizado con nuevo contenido
    - Mantener versionamiento de contenido

**Importante:** Cada módulo que se cree debe anexar su configuración en los schemas correspondientes y actualizar la versión del bundle.

## 🔗 Enlaces Útiles

- [Gatsby Docs](https://www.gatsbyjs.com/docs/)
- [Styled Components](https://styled-components.com/)
- [Gatsby SEO](https://www.gatsbyjs.com/docs/how-to/adding-common-features/adding-seo-component/)
- [Optimización de Imágenes](https://www.gatsbyjs.com/docs/how-to/images-and-media/using-gatsby-plugin-image/)
- [DBGrid Docs](https://www.npmjs.com/package/dbgrid)
- [Iconoir Icons](https://iconoir.com/)

## 🐛 Troubleshooting

### Problema: Error al ejecutar `yarn start`

**Error:** `gatsby: command not found`

**Solución:**

```bash
# Reinstalar dependencias
rm -rf node_modules yarn.lock
yarn install
```

---

### Problema: Schemas no se actualizan

**Síntoma:** Los cambios en `static/api/schemas/*.json` no se reflejan

**Solución:**

```bash
# 1. Ejecutar bundling manual
yarn schemas:bundle

# 2. Limpiar caché de Gatsby
yarn clean

# 3. Reiniciar servidor
yarn start
```

---

### Problema: Error en build de producción

**Error:** `Cannot find module 'fs-extra'`

**Solución:**

```bash
# Verificar que fs-extra esté en devDependencies
yarn add -D fs-extra dotenv

# Reconstruir
yarn project:publish
```

---

### Problema: Puerto 8000 en uso

**Error:** `Port 8000 is already in use`

**Solución:**

```bash
# Opción 1: Cambiar puerto
gatsby develop -p 8001

# Opción 2: Matar proceso en puerto 8000
# Windows
netstat -ano | findstr :8000
taskkill /PID [PID] /F

# Linux/Mac
lsof -ti:8000 | xargs kill -9
```

---

### Problema: Estilos no se aplican

**Síntoma:** Los componentes no muestran estilos correctamente

**Solución:**

```bash
# 1. Limpiar caché
yarn clean

# 2. Verificar importación de SCSS
# En gatsby-browser.js debe estar:
import "./src/scss/index.scss";

# 3. Reiniciar
yarn start
```

---

### Problema: Actualización de dependencias rompe el build

**Síntoma:** Después de `yarn upgrade` el proyecto no compila

**Solución:**

```bash
# 1. Revertir cambios en package.json
git checkout package.json yarn.lock

# 2. Actualizar de forma selectiva
yarn upgrade [paquete]@[versión]

# 3. Evitar actualizar React a v19 si usas Gatsby 5.x
ncu -u --reject react,react-dom
```

---

### Problema: Schema.json no se genera

**Síntoma:** El archivo `static/api/schema.json` no existe

**Solución:**

```bash
# 1. Verificar que existe el manifest
ls static/api/schemas/_manifest.json

# 2. Ejecutar bundling manual
yarn schemas:bundle

# 3. Verificar que los archivos en manifest existen
# Revisar static/api/schemas/_manifest.json
```

---

### Problema: Hot-reload no funciona en producción

**Síntoma:** Los cambios en schema.json no se reflejan sin recompilar

**Causa:** El archivo está en caché del navegador

**Solución:**

```bash
# 1. Forzar recarga sin caché
Ctrl + Shift + R (Windows/Linux)
Cmd + Shift + R (Mac)

# 2. O agregar query parameter
https://miproyecto.com/api/schema.json?v=2
```

## 📝 Changelog

### Versión 1.0.2 (Enero 2025)

#### 🎯 Mejoras Principales

**Sistema de Schemas Modulares**

- Implementado sistema de schemas modulares con auto-bundling
- Creados 6 archivos JSON organizados por responsabilidad
- Script de bundling automático (`scripts/schemas.js`)
- Watch mode para desarrollo con Nodemon
- Reducción de complejidad en mantenimiento

**Automatización de Sitemap**

- Generación automática de `sitemap.xml`
- Script configurable (`scripts/sitemap.js`)
- Integración con proceso de build

**Optimización de Dependencias**

- Reorganización: 15 runtime + 26 devDependencies
- Eliminación de 3 paquetes innecesarios
- Actualización de 24 paquetes a últimas versiones
- React 18.3.1 (última estable de React 18)
- styled-components 6.1.19 (compatible con React 19)

**Configuración Mejorada**

- Simplificación de `gatsby-node.js`
- Eliminación de fallbacks innecesarios
- Código más limpio y moderno

#### 🔧 Scripts Nuevos

```bash
yarn schemas:bundle   # Bundlea schemas modulares
yarn schemas:watch    # Watch mode para schemas
yarn build:sitemap    # Genera sitemap.xml
```

#### 🚀 Comandos Actualizados

Todos los comandos de build ahora incluyen auto-bundling:

- `yarn start` → Incluye schemas:bundle
- `yarn build` → Incluye schemas:bundle + sitemap
- `yarn project:publish` → Build completo optimizado

#### 📚 Documentación

- README actualizado con nueva arquitectura
- Guías de uso para sistema de schemas
- Documentación de scripts y comandos
- Ejemplos de implementación

---

## 📄 Licencia

Copyright © 2025 Ruba - Digital Booting. Todos los derechos reservados.

## 🏢 Desarrollado por

Digital Booting - Agencia de Desarrollo Web

**Contacto:** [https://digitalbooting.com](https://digitalbooting.com)

---

## 🙏 Contribuciones

Este proyecto sigue las mejores prácticas de:

- **Digital Booting Standards** - Estándares de desarrollo
- **DRY Principle** - Don't Repeat Yourself
- **Component-Driven Development** - Desarrollo basado en componentes
- **Factory Pattern** - Patrón de diseño para schemas

Para contribuir, consulta las guías en el repositorio.

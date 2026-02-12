# AGENTS.md

Este es un proyecto de **Gatsby 5.15.0 + React 18.3.1** que sigue los estándares de Digital Booting para desarrollo de landing pages estáticas con sistema modular de schemas.

## 🚀 Inicio Rápido

### Comandos Esenciales

```bash
# Instalar dependencias
yarn install

# Desarrollo
yarn start                    # localhost:8000
yarn schemas:watch           # Watch mode para schemas

# Build
yarn build                   # Build de producción
yarn project:publish         # Build completo con limpieza

# Utilidades
yarn schemas:bundle          # Bundlear schemas modulares
yarn clean                   # Limpiar caché de Gatsby
```

### Estructura de Directorios

```
src/
├── components/              # Componentes base reutilizables
├── constants/              # Configuraciones y constantes
├── hooks/                  # Custom hooks
├── layout/                 # Componentes de layout
├── modules/                # Módulos de la aplicación
├── widgets/                # Widgets reutilizables con versiones
├── pages/                  # Páginas de Gatsby
├── scss/                   # Estilos globales SCSS
├── services/               # Servicios de API
├── storage/                # Context y state management
└── utils/                  # Utilidades y helpers

static/
├── api/
│   ├── schemas/            # Schemas modulares (desarrollo)
│   │   ├── _manifest.json  # Índice de schemas
│   │   └── *.json          # Schemas por responsabilidad
│   └── schema.json         # Bundle generado (producción)
└── assets/                 # Recursos estáticos
```

---

## 🎯 Principios Fundamentales

### 1. DRY (Don't Repeat Yourself)

**NO duplicar código entre componentes.** Siempre priorizar:

1. **Componentes reutilizables** (`src/components/`):
   - `Flex`, `Box`, `Container`, `Grid` para layouts
   - `Button`, `Input`, `Select`, `Checkbox` para formularios
   - `Text`, `Title` para tipografía
   - `Modal`, `Dialog`, `Alert` para UI/UX

2. **Hooks personalizados** (`src/hooks/`):
   - `useSchema(key)` - Consumir datos del schema
   - `useWidth()` - Detectar breakpoints
   - `useSession()` - Gestión de sesión

3. **Utilidades compartidas** (`src/utils/`):
   - `SuperCSS` - Sistema de props responsive
   - Helpers de formato, validación, etc.

**Ejemplo de componente DRY:**

```javascript
// ❌ INCORRECTO - Hardcodear estilos
const Header = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 20px;
`;

// ✅ CORRECTO - Usar componentes base
import { Flex } from "@quintara.ai/ui/components";

const Header = () => (
  <Flex justify="between" ph={20}>
    {/* contenido */}
  </Flex>
);
```

### 2. Sistema de Schemas Modulares

**Los schemas son la fuente de verdad para el contenido.**

#### Arquitectura

```
static/api/schemas/
├── _manifest.json          # Define qué schemas se bundlean
├── navbar.json             # Configuración de navegación
├── footer.json             # Configuración de footer
├── hero.json               # Configuración de hero
├── forms.json              # Configuración de formularios
└── actions.json            # Configuración de acciones

→ Se fusionan en: static/api/schema.json (producción)
```

#### Agregar Nuevo Schema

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

2. **Registrar en manifest** (`_manifest.json`):

```json
{
  "version": 1.0,
  "schemas": [
    "navbar.json",
    "footer.json",
    "mi-schema.json"  // ← Agregar aquí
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
  
  if (!loaded) return <Loading />;
  
  return <div>{miSchema.title}</div>;
};
```

#### Hot-Reload Automático

**En Desarrollo:**

El sistema incluye cache busting automático:

1. Al ejecutar `yarn schemas:bundle`, se genera:
   - `static/api/schema.json` (bundle de datos)
   - `src/constants/schema-version.js` (trigger file con timestamp)

2. Gatsby detecta el cambio en `src/constants/schema-version.js`
3. Hot-reload se activa automáticamente
4. El navegador recarga los schemas con cache busting (`?v=timestamp`)

**En Producción:**

Para actualizar contenido SIN recompilar:
1. Editar `static/api/schema.json` directamente
2. El frontend detectará los cambios automáticamente (cache busting)

---

## 🎨 Styled Components + React Super CSS

### React Super CSS

Sistema de props responsive que extiende styled-components.

**Configuración:** `src/constants/reactive.js`

```javascript
const alias = {
  justify: "justify-content",
  items: "align-items",
  bg: "background-color",
  pv: ["padding-top", "padding-bottom"],
  ph: ["padding-left", "padding-right"],
  // ... más aliases
};

const values = {
  between: "space-between",
  around: "space-around",
  start: "flex-start",
  end: "flex-end",
  // ... más valores
};

const BREAKPOINTS = [320, 768, 980, 1280, 1440];
const BREAKPOINTS_PREFIX = ["xs", "sm", "md", "lg", "xl"];
```

### Uso en Componentes

```javascript
import styled from "styled-components";
import { SuperCSS } from "@utils";

// Styled component con SuperCSS
const Wrapper = styled.div`
  display: flex;
  width: 100%;
  
  ${props => SuperCSS.hydrate(props)}
`;

// Uso con props responsive
<Wrapper 
  justify="between"           // justify-content: space-between
  items="center"              // align-items: center
  pv={20}                     // padding-top/bottom: 20px
  ph={[10, 15, 20]}          // padding horizontal responsive
  bg="primary"                // background-color: $primary
  sm-direction="column"       // flex-direction: column en tablet
>
  <Text size={[14, 16, 18]}>Responsive Text</Text>
</Wrapper>
```

### Props Responsive

```javascript
// Sintaxis: <breakpoint>-<prop>="value"

<Flex 
  direction="row"           // Desktop: row
  sm-direction="column"     // Tablet: column
  xs-direction="column"     // Mobile: column
/>

// Arrays para valores responsive automáticos
<Text 
  size={[14, 16, 18, 20, 22]}  // xs, sm, md, lg, xl
/>
```

---

## 📐 DBGrid 4.0.95

Sistema de grid y breakpoints usado en el proyecto.

### Breakpoints

```scss
// Definidos en DBGrid
--db-breakpoint-xs: 320px;
--db-breakpoint-sm: 768px;
--db-breakpoint-md: 1024px;
--db-breakpoint-lg: 1366px;
--db-breakpoint-xl: 1540px;
--db-breakpoint-2xl: 1920px;
```

### Uso en SCSS

```scss
@import "dbgrid";

.container {
  padding: 20px;
  
  @include since(sm) {
    padding: 30px;
  }
  
  @include since(md) {
    padding: 40px;
  }
}
```

### Uso con Styled Components

```javascript
import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  gap: var(--db-gap, 20px);
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;
```

---

## 🌐 @digitalbooting/request-api

Cliente HTTP optimizado para el proyecto.

### Configuración

**Archivo:** `src/services/instance.js`

```javascript
import { createClient } from "@digitalbooting/request-api";
import { BASE_URL } from "@constants";

const HEADERS = { "Content-Type": "application/json" };
const Api = createClient(BASE_URL, HEADERS);

export default Api;
```

### Uso

```javascript
import Api from "@services/instance";

// GET request
const fetchData = async () => {
  try {
    const response = await Api.get("/endpoint");
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

// POST request
const sendData = async (payload) => {
  try {
    const response = await Api.post("/endpoint", payload);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

```

---

## 🔄 Integración: Schemas → Hooks → Componentes

### Flujo Completo

```
1. Schema Modular (JSON)
   ↓
2. Bundle Automático (schema.json)
   ↓
3. Context Provider (storage/SchemaContext)
   ↓
4. Custom Hook (useSchema)
   ↓
5. Componente (consumo)
```

### Ejemplo Completo

**1. Schema Modular** (`static/api/schemas/navbar.json`):

```json
{
  "navbar": {
    "type": "v1",
    "enabled": true,
    "logo": "assets/brand/logo.svg",
    "menuItems": [
      { "label": "Nosotros", "url": "#about" },
      { "label": "Modelos", "url": "#models" }
    ]
  }
}
```

**2. Hook de Consumo** (`src/hooks/useNavbar.js`):

```javascript
import { useSchema } from "@hooks";

const useNavbar = () => {
  const [loaded, schema] = useSchema("navbar");
  
  if (!loaded || !schema?.enabled) {
    return [false, null];
  }
  
  return [true, schema];
};

export default useNavbar;
```

**3. Componente** (`src/widgets/Navbar/index.js`):

```javascript
import React from "react";
import { useNavbar } from "@hooks";

const Navbar = () => {
  const [loaded, navbar] = useNavbar();
  
  if (!loaded) return null;
  
  return (
    <nav>
      <img src={navbar.logo} alt="Logo" />
      {navbar.menuItems.map((item) => (
        <a key={item.label} href={item.url}>
          {item.label}
        </a>
      ))}
    </nav>
  );
};

export default React.memo(Navbar);
```

---

## 🔢 Sistema de Versiones por Componente

### Concepto

Los componentes pueden tener **múltiples versiones** (v1, v2, v3...) que se seleccionan dinámicamente desde el schema.

### Estructura de Archivos

```
src/widgets/Footer/
├── index.js              # Factory component (selector de versión)
├── v1/
│   ├── index.js          # Footer versión 1
│   └── styles.js         # Estilos v1
├── v2/
│   ├── index.js          # Footer versión 2
│   └── styles.js         # Estilos v2
└── utils/
    └── useFooter.js      # Hook compartido entre versiones
```

### Factory Component

**Archivo:** `src/widgets/Footer/index.js`

```javascript
import React from "react";
import { useSchema } from "@hooks";

// Importar todas las versiones
import FooterV1 from "./v1";
import FooterV2 from "./v2";

const Footer = () => {
  const [loaded, schema] = useSchema("footer");
  
  if (!loaded) return null;
  if (!schema?.footer?.enabled) return null;
  
  // Selector de versión
  switch (schema.footer.type) {
    case "v2":
      return <FooterV2 schema={schema.footer} />;
    case "v1":
    default:
      return <FooterV1 schema={schema.footer} />;
  }
};

export default React.memo(Footer);
```

### Schema con Versión

**Archivo:** `static/api/schemas/footer.json`

```json
{
  "footer": {
    "type": "v2",           // ← Define la versión a usar
    "enabled": true,
    "theme": "dark",
    "logo": {
      "url": "assets/brand/logo.svg",
      "name": "Ruba"
    },
    "social": [
      { "id": "facebook", "url": "...", "label": "..." }
    ]
  }
}
```

### Implementación de Versión

**Archivo:** `src/widgets/Footer/v2/index.js`

```javascript
import React from "react";
import { Flex, Container, Text } from "@quintara.ai/ui/components";
import * as S from "./styles";

const FooterV2 = ({ schema }) => {
  return (
    <S.Wrapper theme={schema.theme}>
      <Container>
        <Flex direction="column" items="center">
          <img src={schema.logo.url} alt={schema.logo.name} />
          
          <S.SocialLinks>
            {schema.social.map((item) => (
              <a key={item.id} href={item.url}>
                {item.label}
              </a>
            ))}
          </S.SocialLinks>
        </Flex>
      </Container>
    </S.Wrapper>
  );
};

export default React.memo(FooterV2);
```

### Beneficios del Sistema de Versiones

1. **A/B Testing**: Cambiar versión sin tocar código
2. **Migración gradual**: Mantener v1 mientras se desarrolla v2
3. **Reutilización**: Compartir utils entre versiones
4. **Rollback fácil**: Volver a versión anterior cambiando schema
5. **Escalabilidad**: Agregar nuevas versiones sin romper existentes

---

## 📝 Convenciones de Código

### Nombres de Componentes

```javascript
// PascalCase para componentes
const ButtonComponent = () => {};

// camelCase para funciones
const handleClick = () => {};

// UPPER_CASE para constantes
const API_BASE_URL = "...";
```

### Styled Components

```javascript
// Prefijo S. para styled components
import * as S from "./styles";

// Uso
<S.Wrapper>
  <S.Title>Título</S.Title>
</S.Wrapper>
```

### Props con $

```javascript
// Props transientes (no pasan al DOM) usan $
const Wrapper = styled.div`
  display: ${({ $type }) => $type === "inline" ? "inline-flex" : "flex"};
`;

// Uso
<Wrapper $type="inline" />
```

### Imports

```javascript
// Orden de imports
import React from "react";                    // 1. React
import styled from "styled-components";       // 2. Librerías externas
import { Flex, Text } from "@quintara.ai/ui/components";     // 3. Componentes internos
import { useSchema } from "@hooks";           // 4. Hooks
import { SuperCSS } from "@utils";            // 5. Utilidades
import * as S from "./styles";                // 6. Estilos locales
```

---

## 🧪 Testing

```bash
# Ejecutar tests (cuando estén configurados)
yarn test

# Tests en watch mode
yarn test:watch
```

### Escribir Tests

```javascript
import { render, screen } from "@testing-library/react";
import MyComponent from "./index";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
```

---

## 🔒 Reglas Importantes

### ❌ NO HACER

1. **NO hardcodear contenido** - Usar schemas
2. **NO duplicar componentes** - Usar los de `src/components/`
3. **NO crear CSS global** - Usar styled-components
4. **NO modificar schemas en build** - Solo en desarrollo
5. **NO usar `any` en TypeScript** - Tipar correctamente

### ✅ SIEMPRE HACER

1. **Usar componentes base** de `src/components/`
2. **Consumir datos desde schemas** vía `useSchema()`
3. **Aplicar SuperCSS** para props responsive
4. **Versionar componentes** cuando hay cambios grandes
5. **Documentar con JSDoc** funciones y hooks complejos
6. **Memorizar componentes** con `React.memo()`
7. **Ejecutar `yarn schemas:bundle`** después de editar schemas

---

## 🚨 Troubleshooting

### Schemas no se actualizan

**Solución automática (recomendada):**

```bash
# El sistema tiene cache busting automático
# Solo ejecuta:
yarn schemas:bundle

# El hot-reload se activará automáticamente
# gracias al trigger file src/constants/schema-version.js
```

**Si persiste el problema:**

```bash
# 1. Limpiar caché del navegador
Ctrl + Shift + R (Windows/Linux)
Cmd + Shift + R (Mac)

# 2. Limpiar caché de Gatsby
yarn clean

# 3. Reiniciar
yarn start
```

### Estilos no se aplican

```bash
# 1. Verificar importación en gatsby-browser.js
import "./src/scss/index.scss";

# 2. Limpiar y reiniciar
yarn clean && yarn start
```

### Error en build

```bash
# Limpiar todo y reconstruir
yarn clean
rm -rf node_modules yarn.lock
yarn install
yarn project:publish
```

---

## 📚 Recursos

- **Gatsby Docs**: https://www.gatsbyjs.com/docs/
- **Styled Components**: https://styled-components.com/
- **DBGrid Docs**: https://www.npmjs.com/package/dbgrid
- **Iconoir Icons**: https://iconoir.com/
- **Digital Booting Standards**: Documentados en MEMORY[user_global]

---

## 🎯 Ejemplo Completo: Crear un Widget con Versiones

### 1. Crear Schema

`static/api/schemas/pricing.json`:

```json
{
  "pricing": {
    "type": "v1",
    "enabled": true,
    "title": "Nuestros Planes",
    "plans": [
      { "name": "Básico", "price": "$99", "features": ["Feature 1"] },
      { "name": "Pro", "price": "$199", "features": ["Feature 1", "Feature 2"] }
    ]
  }
}
```

### 2. Actualizar Manifest

`static/api/schemas/_manifest.json`:

```json
{
  "schemas": [
    "navbar.json",
    "footer.json",
    "pricing.json"  // ← Agregar
  ]
}
```

### 3. Crear Estructura de Widget

```
src/widgets/Pricing/
├── index.js
├── v1/
│   ├── index.js
│   └── styles.js
└── utils/
    └── usePricing.js
```

### 4. Factory Component

`src/widgets/Pricing/index.js`:

```javascript
import React from "react";
import { useSchema } from "@hooks";
import PricingV1 from "./v1";

const Pricing = () => {
  const [loaded, schema] = useSchema("pricing");
  
  if (!loaded || !schema?.enabled) return null;
  
  switch (schema.type) {
    case "v1":
    default:
      return <PricingV1 schema={schema} />;
  }
};

export default React.memo(Pricing);
```

### 5. Implementar Versión

`src/widgets/Pricing/v1/index.js`:

```javascript
import React from "react";
import { Container, Flex, Text, Title } from "@quintara.ai/ui/components";
import * as S from "./styles";

const PricingV1 = ({ schema }) => {
  return (
    <S.Wrapper>
      <Container>
        <Title level={2}>{schema.title}</Title>
        
        <Flex $gap={30} wrap="wrap">
          {schema.plans.map((plan) => (
            <S.Plan key={plan.name}>
              <Text weight={600}>{plan.name}</Text>
              <S.Price>{plan.price}</S.Price>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </S.Plan>
          ))}
        </Flex>
      </Container>
    </S.Wrapper>
  );
};

export default React.memo(PricingV1);
```

`src/widgets/Pricing/v1/styles.js`:

```javascript
import styled from "styled-components";
import { SuperCSS } from "@utils";

export const Wrapper = styled.section`
  padding: 60px 0;
  ${props => SuperCSS.hydrate(props)}
`;

export const Plan = styled.div`
  flex: 1;
  min-width: 300px;
  padding: 30px;
  border: 1px solid #eee;
  border-radius: 8px;
  ${props => SuperCSS.hydrate(props)}
`;

export const Price = styled.div`
  font-size: 2rem;
  font-weight: 700;
  margin: 20px 0;
`;
```

### 6. Bundle y Usar

```bash
# Bundlear schemas
yarn schemas:bundle

# Usar en página
import Pricing from "@widgets/Pricing";

const HomePage = () => (
  <>
    <Hero />
    <Pricing />
    <Footer />
  </>
);
```

---

**Última actualización**: Octubre 2025 | **Versión**: 1.0.2

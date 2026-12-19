# Portafolio profesional · Daniel Remolina

Portafolio web de **Daniel Remolina**, estudiante de Ingeniería de Sistemas de la Universidad de Ibagué (Colombia), con dos perfiles profesionales: **Software Developer** y **Data Analyst**.

## Secciones

- **Hero:** presentación, foto, enlaces sociales y descarga de hoja de vida (Software Developer o Data Analyst).
- **Sobre mí**, **Habilidades**, **Proyectos**, **Educación** y **Contacto**.
- Diseño oscuro con acentos azules, responsive (computador, tablet y celular), menú móvil y animaciones de entrada que respetan la preferencia de "reducir movimiento".

## Tecnologías

React 19 · Vite · JavaScript · CSS · Lucide React · React Icons

## Ejecutar en local

```bash
npm install
npm run dev
```

Otros comandos:

```bash
npm run lint      # revisa el código con ESLint
npm run build     # genera la versión de producción en /dist
npm run preview   # sirve la versión de producción en local
```

## Estructura

```
public/
  cv/                  # hojas de vida en PDF
  images/profile.webp  # foto de perfil
src/
  components/
    Hero.jsx               # navbar, presentación y selector de CV
    PortfolioSections.jsx  # sobre mí, habilidades, proyectos, educación, contacto
  hooks/
    useScrollReveal.js     # animación de aparición al hacer scroll
  App.jsx
  App.css
  index.css
  main.jsx
```

## Contacto

- Correo: danielremo3214@gmail.com
- LinkedIn: https://www.linkedin.com/in/daniel-david-remolina-pinzon-0443a63ab
- GitHub: https://github.com/DanielRemolina-pro
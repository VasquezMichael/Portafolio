# Portafolio de Michael Vasquez

[Visitar el portafolio](https://michael-web.netlify.app/)

Portafolio en español, con foco en desarrollo backend, integraciones y análisis funcional. Cada caso separa el problema, el aporte y una decisión técnica. Los diagramas son ilustrativos y no muestran información interna de clientes ni datos de producción.

## Desarrollo

Requiere Node.js 22 o superior.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
```

La página principal se prerenderiza con Next.js. El contenido de proyectos y experiencia vive en `src/app/portfolio-data.mjs`. El despliegue usa Netlify con `npm run build` y el directorio `.next`.

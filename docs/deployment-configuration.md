# Configuración de despliegue EC3 F3 A12
## Vercel
- Build: `pnpm build`
- Output: `dist`
- En producción el frontend usa siempre `/api`, aunque `VITE_API_URL` conserve una URL absoluta antigua.
- Para desarrollo local, `VITE_API_URL` puede indicar la URL del backend; por defecto usa `/api`.
- `vercel.json` reenvía `/api/*` a `https://task-api-express.vercel.app/api/*` y las demás rutas a `index.html`.
- El proxy mantiene las llamadas en el mismo origen del navegador y evita el preflight CORS entre el frontend y la API.
- Si se cambia el backend, actualiza el destino `/api/:path*` en `vercel.json`.
- Si se elimina el proxy y se llama a la API directamente, el backend debe permitir el origen exacto del frontend en su configuración CORS, incluyendo los dominios Preview usados para probar.

## Frontend
- Repositorio: URL_FRONTEND
- Rama: main
- Servicio: NOMBRE
- URL: https://FRONTEND.onrender.com
- Build: pnpm verify
- Publicación: dist
- VITE_API_URL: https://BACKEND.onrender.com/api
- Rewrite: /* hacia /index.html
## Backend relacionado
- Repositorio: URL_BACKEND
- URL: https://BACKEND.onrender.com
- CORS_ORIGIN: https://FRONTEND.onrender.com
- Salud: /health
- Salud de Atlas: /health/database
- Documentación: /api-docs
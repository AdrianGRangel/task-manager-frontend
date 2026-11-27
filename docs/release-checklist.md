# Lista de liberación Frontend 1.0.0
## Calidad
- [ ] Instalación congelada aprobada.
- [ ] pnpm verify aprobado.
- [ ] Nueve pruebas aprobadas.
- [ ] build y preview aprobados.
## Producción
- [ ] En Vercel, VITE_API_URL está configurada como /api.
- [ ] El rewrite /api está configurado hacia el Backend en vercel.json.
- [ ] Si se consume la API directamente, CORS_ORIGIN incluye el dominio exacto del Frontend.
- [ ] render.yaml está sincronizado para despliegues en Render.
- [ ] Rewrite SPA funciona.
- [ ] Salud y Atlas responden 200.
- [ ] Prueba de humo aprobada.
## Aceptación
- [ ] Registro login restauración y logout.
- [ ] CRUD como user.
- [ ] 403 de user.
- [ ] 204 de admin.
- [ ] Filtros paginación detalle y 404.
- [ ] 401 elimina sesión inválida.
## Seguridad y versión
- [ ] No existen secretos en Git.
- [ ] Las evidencias ocultan credenciales.
- [ ] README y CHANGELOG actualizados.
- [ ] v1.0.0 apunta al commit desplegado.
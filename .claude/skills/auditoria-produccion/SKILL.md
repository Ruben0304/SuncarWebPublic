---
name: auditoria-produccion
description: Auditoría de seguridad obligatoria antes de subir un cambio a producción de la web pública de SunCar (push a main / despliegue). Úsala siempre que alguien diga "subir a producción", "desplegar", "publicar", "push a main" o pregunte si un cambio es seguro de publicar.
---

# Auditoría de seguridad antes de producción (web pública SuncarWebPublic)

La skill completa vive en el backend: lee y sigue
`../SunCarBackend/.claude/skills/auditoria-produccion/SKILL.md` (si el backend no está como carpeta hermana,
pide la ruta o usa `SUNCAR_DIR`). Para este repo:

```bash
../SunCarBackend/.claude/skills/auditoria-produccion/auditar.sh public --build
```

Después haz la revisión manual del diff (`git diff origin/main...HEAD`) que describe esa skill y da el veredicto
SEGURO / NO SEGURO. Ojo especial aquí: es la cara pública, sin sesión; nada de datos de clientes, y las rutas
`app/api/*` que hacen de proxy al backend no deben abrir endpoints que el backend protege.

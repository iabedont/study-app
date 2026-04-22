# adark | study-app

Repositorio tecnico para study-app.

## Introduccion

study-app implementa un banco de preguntas modular para practica y evaluacion rapida de contenidos de tematica general.

Enfoque:
- Operacion sencilla en entorno Linux.
- Mantenibilidad del contenido academico.
- Trazabilidad entre codigo, pruebas y reportes.

## Arquitectura / Diseno Tecnico

Componentes:
- app.js: Motor de flujo del cuestionario (modos, progreso, puntaje, banco de errores).
- questions.js: Dataset de preguntas por categoria.
- index.html: UI del cliente con logica acoplada al motor JS.
- docs/: Documentacion tecnica y academica.
- config/: Plantillas de configuracion por entorno [DEV/STAGE/PROD].
- scripts/: Automatizacion operativa [BOOTSTRAP/CI/AUDIT].
- tests/: Casos de validacion [UNIT/INTEGRATION].

Dominio de contenido:
- Categorias libres definidas por [NOMBRE_DE_CATEGORIA].
- Preguntas de opcion multiple y verdadero/falso.
- Reutilizable para cursos tecnicos, humanisticos o mixtos.

Flujo base:
1. Carga del dataset desde questions.js.
2. Seleccion de modo (Practica, Examen, Repaso).
3. Persistencia local de preguntas incorrectas.
4. Retroalimentacion inmediata y resumen de resultados.

## Requisitos

Requisitos minimos:
- SO: Linux [DISTRO] [VERSION]
- Git: [VERSION]
- Navegador moderno: [CHROME/FIREFOX] [VERSION]
- Python (opcional para servidor local): [VERSION]

## Instalacion y Uso

Clonado:

```bash
git clone [REPO_URL]
cd study-app
```

Ejecucion local (opcion 1):

```bash
python -m http.server 5500
```

Acceso:

```text
http://localhost:5500/index.html
```

## Documentacion Academica

Los reportes tecnicos detallados se mantienen en formato LaTeX en docs/latex/.

Archivos esperados:
- [REPORTE_PRINCIPAL].tex
- [MARCO_TEORICO].tex
- [RESULTADOS_Y_ANALISIS].tex

Compilacion sugerida:

```bash
latexmk -pdf [REPORTE_PRINCIPAL].tex
```

## Convenciones

- Commits: Conventional Commits.
- Versionado: [SEMVER/ACADEMIC_VERSIONING].
- Licencia: MIT.

---
Author: Andres Bedon (adark)
Affiliation: Universidad Tecnica del Norte (Ecuador)
Status: 5th Semester Student

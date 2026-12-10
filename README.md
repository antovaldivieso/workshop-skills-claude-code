# Workshop: Skills en Claude Code

Material del workshop **«Skills en Claude Code»** para desarrolladores. También sirve como guía autónoma para
quien no asista.

El caso de ejemplo: una skill que **revisa la accesibilidad de un componente**
(teclado y foco, ARIA, contraste y semántica) y devuelve hallazgos priorizados.

> Las afirmaciones sobre productos se apoyan en documentación oficial (fuentes al final).
> Contrastado el 6 de diciembre de 2026; esa documentación cambia con frecuencia.

Link workshop: https://antovaldivieso.github.io/workshop-skills-claude-code/

## Estructura

```
.
├── README.md
├── .claude/skills/
│   ├── revision-a11y/            # versión manual: un archivo, instrucciones extensas
│   │   └── SKILL.md
│   └── revision-a11y-liviana/    # misma idea, optimizada para gastar menos tokens
│       ├── SKILL.md              # corto: pasos y criterio de uso
│       └── references/           # checklists, leídos solo cuando hacen falta
├── ejemplos/                     # componentes con fallas conocidas + FALLAS.md (respuestas)
├── ejercicios/                   # 3 ejercicios guiados (10 min en total), con solución
└── docs/                         # sitio estático (GitHub Pages)
```

## Cómo probarlo (5 minutos)

1. Abre Claude Code en la raíz de este repo (las skills de `.claude/skills/` se cargan por ser del proyecto).
2. Comprueba que se detectaron: escribe `/skills` y busca `revision-a11y` y `revision-a11y-liviana`.
   Si no aparecen, ejecuta `/reload-skills`.
3. Prueba la activación natural:
   `¿Este componente es accesible?` seguida de `ejemplos/boton-div.html`.
4. Prueba la invocación manual: `/revision-a11y ejemplos/modal-sin-foco.html`.
5. Compara el resultado con `ejemplos/FALLAS.md`.

## Las dos skills

| | `revision-a11y` | `revision-a11y-liviana` |
|---|---|---|
| Alcance | Auditoría completa, informe detallado | Chequeo rápido, hallazgos breves |
| Estructura | Un solo `SKILL.md` (~145 líneas) | `SKILL.md` (~50 líneas) + `references/` |
| Detalle | Todo en el cuerpo, se carga al invocar | En `references/`, se lee solo lo que aplica |
| Frontmatter | `name`, `description` | `name`, `description` |

Ambas usan **solo** `name` y `description`, con las frases de activación dentro de
`description`, para mantener el formato portable a otros agentes. Sus descripciones
se diferencian por alcance («completa» frente a «rápido») para no competir al activarse.

La carpeta `references/` es una de las carpetas opcionales que recomienda el estándar
Agent Skills (junto con `scripts/` y `assets/`). Claude Code solo habla de archivos de
apoyo en general, así que `SKILL.md` los enlaza explícitamente.

## Ejercicios

1. [Pregunta y lee](ejercicios/01-preguntar-y-leer/README.md) (3 min)
2. [Arréglalo y vuelve a revisar](ejercicios/02-arreglar-y-revisar/README.md) (4 min)
3. [Llámala a mano y compara](ejercicios/03-manual-vs-liviana/README.md) (3 min)

## Sitio de la guía

La carpeta `docs/` es una página estática (HTML y CSS, sin build) con las 8 secciones del workshop más una de descarga.
Para verla localmente abre `docs/index.html` en el navegador.

## Fuentes oficiales

- Claude Code, skills: <https://code.claude.com/docs/en/skills>
- Subagentes: <https://code.claude.com/docs/en/sub-agents> · MCP: <https://code.claude.com/docs/en/mcp> · CLAUDE.md: <https://code.claude.com/docs/en/memory>
- Estándar abierto: <https://agentskills.io/specification>
- Comparación de piezas y costo de contexto: <https://code.claude.com/docs/en/features-overview>
- GitHub Copilot, skills: <https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/agents/about-agent-skills> · matriz: <https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/copilot-feature-matrix>
- VS Code, referencia de skills: <https://code.visualstudio.com/docs/agents/reference/agent-skills-reference>

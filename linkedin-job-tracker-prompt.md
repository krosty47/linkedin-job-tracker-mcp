# Prompt para Claude Code — LinkedIn MCP + Job Tracker UI

Copiá y pegá esto en Claude Code:

---

## Setup LinkedIn MCP + Job Tracker

Necesito que hagas dos cosas:

### 1. Configurar el LinkedIn MCP Server

Instalá y configurá el MCP server de `stickerdaniel/linkedin-mcp-server` para poder buscar trabajos desde Claude Code.

Pasos:
- Instalá con `uvx` (necesito tener `uv` instalado)
- Ejecutá `uvx linkedin-scraper-mcp --get-session` para autenticarme (se abre un browser donde me logueo manualmente)
- Configurá el MCP en mi `~/.claude/settings.json` o el archivo correspondiente con:

```json
{
  "mcpServers": {
    "linkedin": {
      "command": "uvx",
      "args": ["linkedin-scraper-mcp"]
    }
  }
}
```

- Verificá que el server funciona correctamente haciendo una búsqueda de prueba

### 2. Crear una UI simple de Job Tracker

Creá una app web minimalista con React + Vite + TypeScript para trackear mis aplicaciones a trabajos. Tiene que ser MUY simple.

**Stack:** React, Vite, TypeScript, Tailwind CSS, localStorage para persistencia.

**Features:**
- Tabla/lista de jobs con columnas: Company, Role, Status, Date Applied, Link, Notes
- Status con opciones: Bookmarked, Applied, Interview, Offer, Rejected
- Botón para agregar job manualmente (modal o inline form)
- Filtro por status
- Los datos se guardan en localStorage
- Export a CSV

**UI:**
- Dark mode por defecto
- Responsive pero priorizando desktop
- Minimalista, sin overengineering
- Un solo archivo de componentes está bien, no necesito atomic design

**NO necesito:**
- Auth/login
- Backend/base de datos
- Tests
- CI/CD
- Storybook

Arrancá por el MCP setup y después creá la app.

---

## Notas

- Si no tenés `uv` instalado, instalalo con: `curl -LsSf https://astral.sh/uv/install.sh | sh`
- La sesión de LinkedIn se guarda en `~/.linkedin-mcp/session.json`
- Si hay captcha, el browser se abre para resolverlo manualmente (tenés 5 min)
- El MCP te da estos tools: `search_jobs`, `get_recommended_jobs`, `get_person_profile`, `get_company_profile`, `get_job_details`

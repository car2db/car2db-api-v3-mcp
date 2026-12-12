# Car2DB MCP Server

[![npm version](https://img.shields.io/npm/v/@car2db/mcp-server)](https://www.npmjs.com/package/@car2db/mcp-server)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Car specifications for AI assistants. This MCP server connects Claude, Cursor, VS Code and other MCP clients to the [Car2DB API](https://car2db.com/api/): makes, models, generations, trims, technical specs and equipment.

**[Get a free demo key](https://car2db.com/api-token-demo/)** — sent by email, no card required.

## What is inside

- 450+ makes, 5,800+ models, 120,000+ trims
- Cars from the USA, Europe, Japan, Korea and China
- 80+ specification fields: engine, performance, transmission, fuel consumption, dimensions, weight
- Equipment and options for individual trims
- Monthly data updates

Not included: VIN decoding, license plates, prices, photos.

## Use cases

| Task | Example prompt |
|------|----------------|
| Look up specs | "What are the engine, power and dimensions of the BMW X5 xDrive40i?" |
| Compare cars | "Compare the Audi Q7 3.0 AT 333 hp and the BMW X5 xDrive40i" |
| Fill a product catalog | "List all generations of the BMW X5 with production years" |
| Check equipment | "Which options are standard on this trim?" |
| Build an integration | "Write code that fills make, model and trim dropdowns from this data" |

All of these work with the demo key: it covers Audi and BMW.

## Quick start

1. Get a key: [free demo](https://car2db.com/api-token-demo/) or [full access](https://car2db.com/api/).
2. Add the server to your client. Node.js 20 or newer is required.

### Claude Desktop

`claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "car2db": {
      "command": "npx",
      "args": ["-y", "@car2db/mcp-server"],
      "env": {
        "CAR2DB_API_KEY": "your_api_key_here",
        "CAR2DB_REFERER": "https://yourproject.com"
      }
    }
  }
}
```

Without editing files: download [car2db-api-v3-mcp.mcpb](https://github.com/car2db/car2db-api-v3-mcp/releases/latest/download/car2db-api-v3-mcp.mcpb), open it in Claude Desktop and enter the key.

### Claude Code

```bash
claude mcp add car2db \
  --env CAR2DB_API_KEY=your_api_key_here \
  --env CAR2DB_REFERER=https://yourproject.com \
  -- npx -y @car2db/mcp-server
```

### Cursor

`.cursor/mcp.json` in the project or `~/.cursor/mcp.json`: the same JSON as for Claude Desktop.

### VS Code (GitHub Copilot)

`.vscode/mcp.json`:

```json
{
  "servers": {
    "car2db": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@car2db/mcp-server"],
      "env": {
        "CAR2DB_API_KEY": "your_api_key_here",
        "CAR2DB_REFERER": "https://yourproject.com"
      }
    }
  }
}
```

## Keys and limits

| | Demo | Full |
|---|---|---|
| Price | Free | $49 per month |
| Data | Audi and BMW | All makes |
| Requests | 1,000 per month | Fair use |
| Get it | [car2db.com/api-token-demo](https://car2db.com/api-token-demo/) | [car2db.com/api](https://car2db.com/api/) |

The same data is available as a [MySQL and CSV download](https://car2db.com/) and an [Excel file](https://car2db.com/excel/).

## Configuration

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `CAR2DB_API_KEY` | Yes | — | API key |
| `CAR2DB_REFERER` | No | MCP client name | URL of your project, sent in the `Referer` header |
| `CAR2DB_LANGUAGE` | No | `en-US` | Language of specifications and equipment |

Languages: `en-US`, `de-DE`, `es-ES`, `fr-FR`, `it-IT`, `pl-PL`, `pt-BR`, `da-DA`, `tr-TR`, `ru-RU`, `ar-SA` (Arabic data arrives with the late December 2026 update; until then responses are in English).

## Tools

| Tool | Returns | Parameters |
|------|---------|------------|
| `search_vehicles` | Models and matching trims for a text query | `q`, `typeId`, `yearFrom`, `yearTo` |
| `get_trim_full` | All specifications of a trim and its equipment list | `trimId` |
| `get_equipment_full` | All options of an equipment package | `equipmentId` |
| `browse_catalog` | One catalog level without pagination | `level`, parent IDs, `typeId` |
| `list_makes` | Makes | `typeId`, `page`, `itemsPerPage` |
| `list_models` | Models | `makeId`, `typeId`, `page`, `itemsPerPage` |
| `list_generations` | Generations with production years | `modelId`, `typeId`, `page`, `itemsPerPage` |
| `list_series` | Body styles | `modelId`, `generationId`, `typeId`, `page`, `itemsPerPage` |
| `list_trims` | Trims | `seriesId`, `modelId`, `typeId`, `page`, `itemsPerPage` |
| `get_year_vehicles` | IDs of makes and models produced in a year | `year`, `typeId` |

`itemsPerPage` is capped at 100. `typeId` is `1` for passenger cars; other vehicle types return `403` unless the key includes them.

### Example

Prompt: "What are the specs of the BMW X5 xDrive40i?"

1. `search_vehicles` with `q: "BMW X5 xDrive40i"` finds trim `238451`.
2. `get_trim_full` with `trimId: 238451` returns the full record. Its key specifications:

```json
{
  "engineVolume": 2998,
  "power": 340,
  "transmission": "Automatic",
  "transmissionGears": 8,
  "drive": "All wheel drive (AWD)",
  "bodyType": "Crossover",
  "seats": 5,
  "acceleration": 5.5,
  "fuelConsumptionMixed": 8.5,
  "maxSpeed": 243
}
```

## Troubleshooting

| Error | Cause |
|-------|-------|
| `CAR2DB_API_KEY is not set` | No key in the server settings. [Get a free demo key](https://car2db.com/api-token-demo/) |
| `401` | The key is mistyped or expired |
| `403` | The key does not include this vehicle type |
| `429` | Too many requests, retry later |

## Development

```bash
git clone https://github.com/car2db/car2db-api-v3-mcp.git
cd car2db-api-v3-mcp
npm install
npm run build
npm run typecheck
```

## Links

- [Car2DB API](https://car2db.com/api/) and [API documentation](https://v3.api.car2db.com/docs)
- [Code examples](https://github.com/car2db/car2db-api-v3-examples): Python, JavaScript, PHP, C#, Go, cURL, Postman
- [npm package](https://www.npmjs.com/package/@car2db/mcp-server)
- Questions about the API and keys: support@car2db.com, [Telegram](https://t.me/car2db_support_bot)
- Problems with this server: [GitHub Issues](https://github.com/car2db/car2db-api-v3-mcp/issues)

## License

MIT

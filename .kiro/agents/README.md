# `.kiro/agents/` — Local agents for onebill-shell-starter

## `figma-to-feature`

Turns a Figma design into a React feature folder **entirely inside `onebill-shell-starter`**. All reads and writes stay in this project — the agent never touches `pricing-studio`.

### Invoke it

```sh
# Swap into the agent for the current chat
/agent swap figma-to-feature
```

Then send a Figma URL — e.g. `https://www.figma.com/design/.../?node-id=0-1`.

The agent reads the design through the Figma MCP (`add_figma_file`, `view_node`, `read_comments`). No other input sources — if the MCP can't reach the file, the agent stops and asks you to check access.

### What it does

1. Reads the Figma design via the MCP.
2. Classifies the screen by reading the shell shapes used in `src/pages/SettlementPolicy/` and `src/samples/*.jsx`.
3. Maps every Figma element to an existing OBDS primitive in this project — **fails hard** if any element has no match (never invents).
4. Writes:
   - `src/pages/<Feature>/` — feature folder (Main/Create views, components, hooks, CSS)
   - `src/Routes/<Feature>/<Feature>Routing.jsx` — feature router
   - Adds entries to `src/constants/RouteConstants.jsx`, `src/Routes/RootRouting.jsx`, `src/components/Layout/useSideMenuData.jsx`
5. Prints a summary with the `cp -r` command you run manually to promote the folder into `pricing-studio`.

### What it does NOT do

- Does not read from or write to `pricing-studio` — treat this agent as if that project didn't exist.
- Does not modify OBDS components, translations, or samples.
- Does not run the build or open the dev server — you do that after review.
- Does not add service hooks / backend calls. Mock-only. Swap for real services when you copy the folder into `pricing-studio`.

### Reference paths (all inside this project — source code only)

| Purpose | Where |
|---|---|
| OBDS primitives — barrel | `src/components/index.jsx` |
| OBDS primitives — sources | `src/components/**/*.jsx` |
| Global CSS classes | `src/index.scss` |
| Component CSS classes | `src/components/**/*.{scss,css}` |
| Worked example (listing + create) | `src/pages/SettlementPolicy/` |
| More precedents | `src/samples/*.jsx` |

The agent does **not** read `component-docs/` — source files are the single source of truth for what exists.

### Files

- `figma-to-feature.json` — agent config (tools, write-path allowlist, context resources)
- `figma-to-feature.prompt.md` — the full system prompt (rules, procedure, anti-patterns)

### Editing the agent

```sh
/agent edit figma-to-feature
```

Or edit either file directly — they're plain text.

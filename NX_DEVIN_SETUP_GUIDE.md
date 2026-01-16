# Nx + Devin Integration Setup Guide

This guide explains how to configure your Nx monorepo to work optimally with Devin AI.

## Overview

Nx provides AI integration through two methods:
1. **CLAUDE.md / AGENTS.md files** (Recommended) - Static configuration files that Devin reads directly
2. **Nx MCP Server** - Dynamic Model Context Protocol server (has compatibility issues with Devin's MCP runtime)

We recommend **Option 1** for Devin integration due to reliability.

---

## Option 1: AI Config Files (Recommended)

### Step 1: Generate AI Configuration

Run this command in your Nx workspace root:

```bash
npx nx configure-ai-agents
```

This interactive command will:
- Ask which AI agents to configure (select Claude Code)
- Generate `CLAUDE.md` with Nx-specific guidelines
- Generate `.mcp.json` (for IDE integrations like Cursor/VS Code)

### Step 2: Commit the Generated Files

```bash
git add CLAUDE.md .mcp.json
git commit -m "Add AI agent configuration files"
```

### Step 3: What Devin Gets

The `CLAUDE.md` file tells Devin:
- To use `nx run`, `nx run-many`, `nx affected` for tasks instead of underlying tools directly
- How to understand workspace architecture
- To use Nx documentation for configuration questions
- Best practices for working with Nx monorepos

### Example CLAUDE.md Content

```markdown
# General Guidelines for working with Nx

- When running tasks (build, lint, test, e2e, etc.), always prefer running through `nx`
- Use `nx show projects` to list all projects
- Use `nx show project <name>` to see project details
- Use `nx graph` to visualize project dependencies
- For Nx configuration questions, refer to https://nx.dev/docs
```

---

## Option 2: Nx MCP Server (Advanced)

> **Note:** As of January 2026, the Nx MCP Server has compatibility issues with Devin's MCP Marketplace due to initialization timing. The server takes ~10-15 seconds to build the project graph, which may exceed Devin's MCP client timeout.

### If You Want to Try It Anyway

1. **Add to Devin's MCP Marketplace** (Settings > MCP Marketplace > Add Your Own):
   - Server Name: `nx-mcp`
   - Transport Type: `STDIO`
   - Command: `npx`
   - Arguments: `nx-mcp@latest` and `/home/ubuntu/repos/{your-repo-name}`

2. **The workspace path is required** - Without it, the server runs from `/home/ubuntu` and can't find your Nx workspace.

3. **Known Issues:**
   - `ServerConnectionError: Failed to fetch server capabilities`
   - `BrokenResourceError` during tool calls
   - These occur even when the server works correctly via manual stdio testing

### MCP Server Tools (When Working)

The Nx MCP server provides these tools:
- `nx_workspace` - Get workspace structure, projects, and dependencies
- `nx_project_details` - Get details for a specific project
- `nx_generators` - List available code generators
- `nx_generator_schema` - Get schema for a specific generator
- `nx_docs` - Search Nx documentation
- `nx_available_plugins` - List available Nx plugins

---

## Devin Repo Setup Instructions

Add these to your repo's Devin setup instructions:

```
# Install dependencies
npm install

# (Optional) Verify Nx workspace
npx nx show projects
```

---

## Best Practices for Nx + Devin

1. **Use Nx commands** - Always ask Devin to use `nx run <project>:<target>` instead of running tools directly

2. **Leverage the project graph** - Ask Devin to run `nx graph --file=graph.json` to understand project relationships

3. **Use affected commands** - For PRs, ask Devin to use `nx affected -t test` to only test changed projects

4. **Generate code with Nx** - Ask Devin to use `nx g @nx/js:lib` instead of manually creating files

5. **Check project details** - Ask Devin to run `nx show project <name>` to understand available targets

---

## Troubleshooting

### "Cannot find nx.json"
- Ensure you're in the Nx workspace root directory
- Run `npm install` to install dependencies

### MCP Server Not Connecting
- This is a known issue with Devin's MCP runtime
- Use the CLAUDE.md approach instead

### Nx Daemon Issues
- Run `nx reset` to clear the Nx cache and restart the daemon

---

## Resources

- [Nx Documentation](https://nx.dev/docs)
- [Nx AI Integration Guide](https://nx.dev/docs/getting-started/ai-setup)
- [Nx MCP Server Reference](https://nx.dev/docs/reference/nx-mcp)
- [Devin MCP Marketplace Docs](https://docs.devinenterprise.com/work-with-devin/mcp)

---

## Test Repository

This repository (`EvangelosG/nx-mcp-test`) was created to test Nx + Devin integration. It contains:
- Two TypeScript libraries: `@nx-mcp-test/shared-utils` and `@nx-mcp-test/api-client`
- AI configuration files (`CLAUDE.md`, `.mcp.json`)
- This setup guide

Feel free to use it as a reference for your own Nx monorepo setup.

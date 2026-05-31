# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is an Obsidian vault. It is primarily a personal knowledge base (notes, documents, templates) rather than a software project. There is no build system, test runner, or compilation step.

## Structure

Obsidian vaults typically organize content as:
- Markdown (`.md`) files — the primary content
- `.obsidian/` — vault configuration (plugins, themes, hotkeys, graph settings)
- `templates/` or `Templates/` — reusable note templates
- Attachments folder — images and other embedded files

## Working with this vault

- All notes are plain Markdown. Internal links use Obsidian's `[[wikilink]]` syntax.
- Frontmatter (YAML between `---` delimiters) is used for metadata like tags, dates, and aliases.
- Do not modify files inside `.obsidian/` unless explicitly asked — those are managed by the Obsidian app.

## Project specs & agents

- [specs.md](.claude/specs.md) — full project spec (requirements, file structure, design tokens, component contracts, APIs). **Read before any modification; update after every change.**
- [agents/evaluator.md](.claude/agents/evaluator.md) — isolated pre-build code quality agent. Run before every `npm run build`. Checks cleanliness, security, and standards against the spec.

### Modification workflow
1. Read `specs.md` to understand current state and contracts.
2. Make the change.
3. Invoke the `evaluator` agent to check the diff.
4. Fix any high-severity findings.
5. Update `specs.md` to reflect what changed.

## Rules

- [Website Design Replication](.claude/rules/website-design-replication.md) — workflow and rules for recreating website designs from reference images

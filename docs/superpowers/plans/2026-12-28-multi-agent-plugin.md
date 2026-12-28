# Multi-agent game-dev plugin Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans.

**Goal:** Seven skills in one plugin that installs across coding agents.

**Architecture:** Repo root is the plugin. Skills in `skills/`; per-agent manifests
beside it. `scripts/validate.mjs` checks them all with no dependencies.

**Spec:** docs/superpowers/specs/2026-12-28-multi-agent-plugin-design.md

## Global Constraints
- Plugin name `game-dev-skills`, version `1.0.0`, license MIT.
- `name` equals folder name; `description` <= 1024 chars.
- No links out of a skill folder.

## Review Focus
- One skill copied alone: every file it mentions is present.
- A manifest version bumped in one place only: validation fails.
- Gemini loads `GEMINI.md` by default: users must not get contributor rules.
- Playtest script against a page with a console error: non-zero exit.
- Game saved state unavailable (private window): 2D template still runs.

## Tasks
### 1. Validator, layout and manifests
- [x] Write `scripts/validate.mjs`; run it; it fails (no `skills/`, no manifests)
- [x] `git mv web-game-builder skills/web-game-builder`
- [x] Add `.claude-plugin/{plugin,marketplace}.json`, `.codex-plugin/plugin.json`,
      `.agents/plugins/marketplace.json`, `.cursor-plugin/{plugin,marketplace}.json`,
      `gemini-extension.json` (contextFileName `skills/README.md`)
### 2. Skills
- [x] web-game-2d, with a runnable Phaser template under `assets/`
- [x] game-playtest, with `scripts/playtest.mjs`
- [x] game-design, game-audio, game-performance, game-publish
### 3. Docs
- [x] README.md, LICENSE, AGENTS.md, CLAUDE.md, GEMINI.md, skills/README.md
### 4. Verify
- [x] Validator passes; a deliberate version mismatch fails it
- [x] Template builds; playtest passes on it and fails on a broken copy
- [x] Audio and performance snippets run in Chromium
- [x] `claude plugin validate --strict`; install from a local marketplace
- [x] Real Codex and Gemini CLIs and `skills` CLI install from the local folder
- [x] Code review (self-review), commit, push

# @osuki-dev/muqun-theme

## 2.5.1

### Patch Changes

- [#42](https://github.com/osuki-dev/muqun-theme-cli/pull/42) [`3d3ff5a`](https://github.com/osuki-dev/muqun-theme-cli/commit/3d3ff5a4fcbe03fcd19c9d63de526d298c7fa913) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Normalize the command entry point to a package-relative bin path to avoid npm
  reporting a misleading executable-removal warning. Verify the installed published command before creating
  release tags; registry processing delays or a missing executable now fail the
  release check instead of being hidden by an echo command.

## 2.5.0

### Minor Changes

- [#40](https://github.com/osuki-dev/muqun-theme-cli/pull/40) [`8678f42`](https://github.com/osuki-dev/muqun-theme-cli/commit/8678f429e51afc6aca84483f77f8e550c6f14e3e) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Support optional Home artwork composition profiles for Classic, Editorial and Desktop,
  including responsive anchoring, size, offsets and edge fades. Recognize independent
  shared Bots, reply, Bot management and new-session artwork slots, with an explicit
  null-preserving shared Bots fallback contract for renderers. Allow responsive action
  image dimensions through homeActionSizes while keeping hit targets host-owned. Preserve these fields through
  theme packaging and document semantic icon fallbacks, full-figure composition and
  noninteractive artwork. Existing packs retain their legacy placement.

- [#40](https://github.com/osuki-dev/muqun-theme-cli/pull/40) [`8678f42`](https://github.com/osuki-dev/muqun-theme-cli/commit/8678f429e51afc6aca84483f77f8e550c6f14e3e) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Recognize semantic Home icons for Bots, management, sessions, terminals, computers,
  projects, disclosure, attention, search and close, plus the existing conversation
  control. Expose optional roles as null in new scaffolds and document the App's
  legacy and native fallbacks. Existing theme packs need no migration.

## 2.4.1

### Patch Changes

- [#38](https://github.com/osuki-dev/muqun-theme-cli/pull/38) [`0dd655c`](https://github.com/osuki-dev/muqun-theme-cli/commit/0dd655c57a7a9aa0f9c501cb84f2a5b4dcdf00e4) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Publish gallery previews with a SHA-256 content digest in their filenames so updated artwork receives a fresh image-cache address. Identical preview bytes retain the same address across unrelated theme changes. Rebuild the catalogue with this CLI to adopt the new paths; no theme version or artwork changes are required. Published mirrors should retain older preview objects for readers holding earlier catalogues.

## 2.4.0

### Minor Changes

- [#36](https://github.com/osuki-dev/muqun-theme-cli/pull/36) [`245cc6e`](https://github.com/osuki-dev/muqun-theme-cli/commit/245cc6e7eeeb46a64ef2dbd190058e5c97b8eeed) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Recognize the optional `chrome.parameters` theme icon for the Home composer task-options control. Include its independent placeholder in new theme scaffolds and document native sliders fallback for existing themes.

- [#36](https://github.com/osuki-dev/muqun-theme-cli/pull/36) [`245cc6e`](https://github.com/osuki-dev/muqun-theme-cli/commit/245cc6e7eeeb46a64ef2dbd190058e5c97b8eeed) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Validate optional image outsets for Home composer background artwork: up to 12 dp on either side and 8 dp below. Outsets affect artwork only, with clipping preserved when omitted. Packs using this image property require a supporting App; older strict image schemas may reject it.

- [#36](https://github.com/osuki-dev/muqun-theme-cli/pull/36) [`245cc6e`](https://github.com/osuki-dev/muqun-theme-cli/commit/245cc6e7eeeb46a64ef2dbd190058e5c97b8eeed) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Recognize the optional `home.composer.background` artwork slot for Home draft fields. Document responsive variants, authored opacity and clear text areas; include an authoring scaffold example. Existing themes remain valid without this slot.

- [#36](https://github.com/osuki-dev/muqun-theme-cli/pull/36) [`245cc6e`](https://github.com/osuki-dev/muqun-theme-cli/commit/245cc6e7eeeb46a64ef2dbd190058e5c97b8eeed) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Recognize the optional Home composer decoration slot and document its bounded transparent overhang, responsive artwork, and safe text areas. Preserve the independent clipped input background slot.

### Patch Changes

- [#36](https://github.com/osuki-dev/muqun-theme-cli/pull/36) [`245cc6e`](https://github.com/osuki-dev/muqun-theme-cli/commit/245cc6e7eeeb46a64ef2dbd190058e5c97b8eeed) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Clarify that Home input base opacity follows theme and reader preferences independently of artwork strength. Document exact per-theme asset, responsive, layout, mode and fallback review coverage without conflating source checks with native evidence.

- [#36](https://github.com/osuki-dev/muqun-theme-cli/pull/36) [`245cc6e`](https://github.com/osuki-dev/muqun-theme-cli/commit/245cc6e7eeeb46a64ef2dbd190058e5c97b8eeed) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Correct wallpaper and empty-artwork slot names in authoring instructions. Clarify full-scene composition without duplicate foreground subjects, and require gallery previews to show theme visuals rather than simulated App controls.

- [#36](https://github.com/osuki-dev/muqun-theme-cli/pull/36) [`245cc6e`](https://github.com/osuki-dev/muqun-theme-cli/commit/245cc6e7eeeb46a64ef2dbd190058e5c97b8eeed) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Install linked authoring references with the skill and report missing or stale references during checks. Correct wallpaper names and keep the Home composer contract consistent in the Editorial reference.

## 2.3.1

### Patch Changes

- [#34](https://github.com/osuki-dev/muqun-theme-cli/pull/34) [`5faed09`](https://github.com/osuki-dev/muqun-theme-cli/commit/5faed09d7b0ff1d248c7e2c66437ff828ce38e64) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Support optional `iconDirections` metadata so one theme arrow can be rotated correctly for Home quick actions and the Gateway picker. Authors declare the direction actually drawn into the image; older Apps ignore this metadata and keep their existing icon behavior.

## 2.3.0

### Minor Changes

- [#32](https://github.com/osuki-dev/muqun-theme-cli/pull/32) [`3a9470f`](https://github.com/osuki-dev/muqun-theme-cli/commit/3a9470f69cd3bfa15ec6514bd19dd2b5e6819dcd) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Accept `dust`, `embers`, `snow`, and `stars` ambient effects in theme manifests and generated authoring schema. Document static speed, restrained particle settings, and the requirement for a compatible App release before publishing themes with these new values.

  Add bounded density and size controls, theme color role palettes, and eight motion directions. Unsupported controls remain valid and produce authoring warnings instead of validation errors.

## 2.2.0

### Minor Changes

- [#30](https://github.com/osuki-dev/muqun-theme-cli/pull/30) [`188b766`](https://github.com/osuki-dev/muqun-theme-cli/commit/188b76668c6024c8f817a4074892d11ec7211e67) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Document and scaffold the optional chrome.create icon for OpenCode’s new-session control. Existing Apps ignore the new icon name and keep their native Plus; no theme schema version change is required. Clarify chrome.attach usage across composer controls.

## 2.1.0

### Minor Changes

- [#28](https://github.com/osuki-dev/muqun-theme-cli/pull/28) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Theme System v2 architecture, slot normalization, and ambient effects.

  - Standardize decoration slots to v2 architecture:
    - `shell.background` -> `shell.wallpaper`
    - `home.background` -> `home.wallpaper`
    - `emptyState.illustration` -> `empty.artwork`
  - Introduce `home.arrow` navigation icon to `THEME_ICON_SLOTS` and CLI scaffolding with fallback to system chevrons.
  - Add `effects` ambient shader schema support and validation (`rain`, `particles`, `scanlines`, `bloom`).
  - Update starter manifest, scaffold, and bundled authoring documentation.

## 2.0.0

### Major Changes

- [#26](https://github.com/osuki-dev/muqun-theme-cli/pull/26) [`1d0e899`](https://github.com/osuki-dev/muqun-theme-cli/commit/1d0e899c4d26739451d904cf6e77eebf87e8e0d8) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Unify Home artwork authoring and synchronize previews with the current Classic and Editorial layouts.

  This is a breaking theme-contract change. Replace `home.hero` and `home.decoration` with one `home.artwork` foreground in `decoration` and every light/dark override. When both old slots exist, choose the intended foreground rather than rendering both. Rename `homeIdentity.hero` to `homeIdentity.artwork`; keep `home.background` as separate wallpaper.

  Use the optional `launch.artwork` slot only when startup needs different artwork. Without a resolved override (including an explicit null override), startup falls back to `home.artwork`, then branding. Provide compact/regular overrides and focal points for phone and tablet crops. Legacy foreground slots have no aliases and are no longer recognized by validation; the old identity field is rejected.

  The starter now creates one Home foreground asset shared with the example startup override, avoiding duplicate illustrations. The bundled authoring skill, schema, and layout guidance use the new contract. Editorial themes may configure `homePresentation.header` and independent `toolbarBackground`, with custom scan/settings glyphs. CLI preview accepts layout, device, and mode selections for the website preview.

  Upgrade the CLI and theme sources together, then run `muqun-theme validate`, `muqun-theme pack`, and `muqun-theme check` before distribution. Consumers must use App and website builds supporting the unified artwork contract; older clients do not render the new foreground slot. No Gateway or Herdr update is required for this theme-only change.

## 1.9.0

### Minor Changes

- [#23](https://github.com/osuki-dev/muqun-theme-cli/pull/23) [`fd9f4f5`](https://github.com/osuki-dev/muqun-theme-cli/commit/fd9f4f56d12c71e7290520354bd0828d18c155b3) Thanks [@ryuhzk](https://github.com/ryuhzk)! - `home.hero` is a decoration slot this build knows, and `homeIdentity.hero` its
  `default`/`hidden` switch — parity with the Muqun app, which now draws the
  theme's own illustration between Home's header row and the server list. The
  slot is validated like `emptyState.illustration`: an image reference with
  `fit`, `opacity`, `focalPoint` and per-mode and per-width overrides, sized
  against the same 1024px budget.

  `check` and `validate` stop reporting `home.hero` as a slot they have never
  heard of, and `init` now scaffolds a seventeenth placeholder, `home-hero.png`,
  wired to the slot with the switch written out beside the Home name and logo.
  No `schemaVersion` bump: the field is additive, and a pack that declares it
  still installs on an app that has not heard of it.

## 1.8.1

### Patch Changes

- [#21](https://github.com/osuki-dev/muqun-theme-cli/pull/21) [`26d3d11`](https://github.com/osuki-dev/muqun-theme-cli/commit/26d3d11c362e7855f0e7f85e92832d56bba1e99b) Thanks [@ryuhzk](https://github.com/ryuhzk)! - The vendored agent skill is 1.4.0: every theme is asked for a 1024x640 preview
  cover, light on the left half and dark on the right, named in `preview`.

## 1.8.0

### Minor Changes

- [#19](https://github.com/osuki-dev/muqun-theme-cli/pull/19) [`a5fd650`](https://github.com/osuki-dev/muqun-theme-cli/commit/a5fd650c17e77586ff612891e3056141fff3e311) Thanks [@ryuhzk](https://github.com/ryuhzk)! - A theme's preview image is published beside its package. When a manifest
  declares `preview`, `build` copies that asset out of the packed theme -- the
  bytes as packed, so the optimised WebP -- into `dist/previews/<id>.<ext>`,
  with the extension (`webp`, `png` or `jpg`) chosen by inspecting the bytes,
  and the index entry gains `preview: "dist/previews/<id>.<ext>"`. A gallery
  can show the picture without downloading the package.

  `dist/previews/` mirrors the index: a theme that stops declaring a preview,
  or whose source is gone, loses its file, and `build` removes anything the
  index does not name. `check` reports a missing, stale or stray preview file
  and names `muqun-theme build` as the fix. `list --json` carries `previewUrl`
  beside `url` when the index came from a URL and the entry has a preview.

- [#19](https://github.com/osuki-dev/muqun-theme-cli/pull/19) [`d9d4cc5`](https://github.com/osuki-dev/muqun-theme-cli/commit/d9d4cc59dde435488acb2dc4b0997ff1c8ed0463) Thanks [@ryuhzk](https://github.com/ryuhzk)! - `init` scaffolds a placeholder preview cover (`assets/preview.png`, 1024x640)
  and names it in `preview`, so a fresh theme already has what galleries show.
  `check --sources --require-preview` refuses a source without one; the themes
  repository's CI uses it.

## 1.7.1

### Patch Changes

- [#17](https://github.com/osuki-dev/muqun-theme-cli/pull/17) [`60521ba`](https://github.com/osuki-dev/muqun-theme-cli/commit/60521bae418e9c1464e83ee8feb05661e197afc9) Thanks [@ryuhzk](https://github.com/ryuhzk)! - `validate` no longer warns that a theme's `preview` image is "declared but
  never drawn". The gallery draws it.

## 1.7.0

### Minor Changes

- [#15](https://github.com/osuki-dev/muqun-theme-cli/pull/15) [`306a0fe`](https://github.com/osuki-dev/muqun-theme-cli/commit/306a0fee22ca9dbfa9a9ed33de0940349cbcb23e) Thanks [@BANG88](https://github.com/BANG88)! - `chrome.attach` is the third chrome glyph a theme may replace, beside
  `chrome.back` and `chrome.send`. It is the composer's attachment control, drawn
  at 17pt in the primary colour by default.

  `src/schema.ts` stays byte-identical to the app's `src/theme/schema.ts` and the
  vendored skill is regenerated from it, both pinned by tests. `init` now
  scaffolds a placeholder for the new glyph as it does for the other two, so an
  author sees the mechanism rather than having to read about it.

  No `schemaVersion` change: `iconsSchema` is an open record, so a pack naming
  `chrome.attach` already parsed — it was simply not drawn. Older app builds keep
  ignoring it, which is the forward compatibility the contract provides.

## 1.6.0

### Minor Changes

- [#13](https://github.com/osuki-dev/muqun-theme-cli/pull/13) [`8c33ad3`](https://github.com/osuki-dev/muqun-theme-cli/commit/8c33ad33d02518f655376abfcda2a1eb852ccc3d) Thanks [@ryuhzk](https://github.com/ryuhzk)! - `preview` shows a theme in a browser while it is being edited.
  `muqun-theme preview <dir|id>` serves the theme directory from
  `http://127.0.0.1:4173/` (or `--port`), reading from disk on every request,
  and opens `https://muqun.dev/themes/preview/?source=…` on it, where the page
  re-reads the theme every two seconds and redraws when a byte changes.
  `--no-open` only prints the addresses; `--site` points at another checkout of
  the website. Ctrl-C stops the server.

## 1.5.0

### Minor Changes

- [`0662e40`](https://github.com/osuki-dev/muqun-theme-cli/commit/0662e40a2c3b620b2911ebb477a5f28ef09e9cea) Thanks [@ryuhzk](https://github.com/ryuhzk)! - `validate` now says what a theme leaves plain: how many of the ten decoration
  slots are filled and which are unset, and whether a `preview` image is
  declared. Notes, not warnings; a palette-only theme is still clean.

## 1.4.0

### Minor Changes

- [#8](https://github.com/osuki-dev/muqun-theme-cli/pull/8) [`f7473f7`](https://github.com/osuki-dev/muqun-theme-cli/commit/f7473f74774b38a4e87a2b456f0ba7b7f130c58d) Thanks [@ryuhzk](https://github.com/ryuhzk)! - `list` reads `https://muqun.dev/api/themes/` by default. `--repo` and `--ref`
  are gone; `--from` still takes any URL or a local `index.json`.

## 1.3.0

### Minor Changes

- [#6](https://github.com/osuki-dev/muqun-theme-cli/pull/6) [`f4f289a`](https://github.com/osuki-dev/muqun-theme-cli/commit/f4f289a5d3a5d22fd2f10a5ffbae0c198f94fac2) Thanks [@ryuhzk](https://github.com/ryuhzk)! - `build` is incremental. Each index entry now carries a `sourceDigest`, a hash
  of `theme.json` and every declared asset. With the previous `dist/` and
  `index.json` present, a source whose digest is unchanged, and whose package
  still has the bytes the index records, is kept rather than repacked, so a
  merge that touched one theme repacks one theme and everything else keeps its
  `sha256`. `build --force` repacks all.

## 1.2.0

### Minor Changes

- [#3](https://github.com/osuki-dev/muqun-theme-cli/pull/3) [`3b629a8`](https://github.com/osuki-dev/muqun-theme-cli/commit/3b629a8359c2365a78cc99d6b377b35c89193e14) Thanks [@ryuhzk](https://github.com/ryuhzk)! - Sources are reviewed; artefacts are built.

  - `build [root]` packs every source in `src/` into `dist/`, removes packages
    whose source is gone, and regenerates `index.json` from the result. This is
    what CI runs after a merge.
  - `check --sources` validates every source and packs it in memory to prove it
    can be, keeping nothing and ignoring `dist/` and `index.json`. This is what
    CI runs on a pull request, which now carries only `src/<id>/`.
  - `list` defaults to the `release` branch, where CI publishes `dist/` and
    `index.json`.
  - `pack` is now a thin write around the shared packing step, so `pack`,
    `build` and `check --sources` cannot disagree about what packs.

## 1.1.0

### Minor Changes

- [#1](https://github.com/osuki-dev/muqun-theme-cli/pull/1) [`24e8faf`](https://github.com/osuki-dev/muqun-theme-cli/commit/24e8faf36715914a016649d5ac46bea78515a356) Thanks [@ryuhzk](https://github.com/ryuhzk)! - The themes repository convention: a directory holding `src/` and `dist/`, with
  an `index.json` catalogue generated from `dist/`.

  - `check [root]` validates every source in `src/<id>/` and every package in
    `dist/<id>.muqun-theme`, and fails when a source has no package, a package
    has no source, a directory name is not its theme's `id`, a package's
    `version` is behind its source, or `index.json` is missing or stale. It
    warns when a vendored `skills/muqun-theme/SKILL.md` differs from the skill
    this CLI carries.
  - `index [root]` writes `index.json`: one entry per packed theme with id, name,
    version, author, license, description, tags, package path, size, sha256 and
    asset count. Deterministic, so `check` holds it current by comparison.
  - `list` reads that index from GitHub (`osuki-dev/muqun-themes` by default)
    with `--search`, `--page` and `--per-page`; `--json` for scripts, `--from`
    for a local file or another URL, `--repo`/`--ref` for another source, and
    `GITHUB_TOKEN` for a private repository.
  - `skill [--out file]` prints the agent authoring skill or writes it to a file.
    The skill is inlined into the executable at build time.
  - Inside a themes repository, `init <id>` defaults to `src/<id>`, `pack <id>`
    reads `src/<id>` and writes `dist/<id>.muqun-theme`, and `validate` and
    `contrast` accept a bare id. Elsewhere, `init` now defaults to `./<id>`
    instead of the current directory, and a default location never overwrites a
    theme that already exists.

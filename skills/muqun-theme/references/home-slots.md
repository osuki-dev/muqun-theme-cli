# Home theme slots

This optional extension gives the existing Classic and Editorial controls semantic
icon roles. It does not select a layout, add a destination, implement Bot avatars,
or ship the proposed unified Home. Names describe actions rather than screen positions,
so they remain useful when navigation moves. This extension is not released yet.

## Icon coverage

| Slot | Consumer | Fallback |
| --- | --- | --- |
| `chrome.search` | Home search and session search | Native search |
| `chrome.close` | Close Home search and clear its query | Native close |
| `home.bots` | Bots destination | Existing native destination glyph |
| `home.bot-manage` | Manage Bots actions | Theme `chrome.settings`, then native settings |
| `home.sessions` | Sessions destination and session/task launch links | Existing native sessions glyph |
| `home.terminal` | Terminal destination, SSH and terminal launch/connection actions | Native terminal glyph |
| `home.computer` | Computer selector and connection identity | Native computer |
| `home.project` | Project group heading | Native folder |
| `home.disclosure` | Computer picker, Bot section and project/child expansion | Oriented `home.arrow`, then native chevron |
| `home.attention` | Needs-you indicator | Native notice |
| `chrome.conversation` | Existing Home reply drawer button; newly recognized by CLI | Oriented `home.arrow`, then native conversation |
| `chrome.create` | Existing create-session/terminal action | Native plus |
| `chrome.scan` | Pair computer | Native scanner |
| `chrome.settings` | App settings | Native settings |
| `chrome.parameters` | Composer task options | Native sliders |
| `chrome.attach`, `chrome.send`, `chrome.back` | Existing composer/navigation controls | Corresponding native glyph |
| `home.arrow` | Open/continue navigation | Existing native arrow |

Consumers keep their existing sizes, accessible labels, touch targets and actions.
A text-only action need not acquire a decorative icon. A state dot is not an icon:
pending, unread and working labels/colors remain data-driven. Themes must not invent
progress percentages or hide an approval request.

Declare each image in `assets`, then reference its id from `icons`. Prefer
transparent monochrome `render: "template"` glyphs so the active theme controls ink
and selection colors. Use `original` only when a fixed-color mark stays legible in
both modes. Do not bake text, counts, notification badges or buttons into images.

```json
{
  "assets": {
    "bots-mark": { "path": "assets/bots-mark.png" },
    "chevron": { "path": "assets/chevron.png" }
  },
  "icons": {
    "home.bots": { "asset": "bots-mark", "render": "template" },
    "home.disclosure": { "asset": "chevron", "render": "template" }
  },
  "iconDirections": { "home.disclosure": "down" }
}
```

This is a fragment to merge into a complete manifest, not an installable theme.
The declared source direction must match the artwork. Disclosure controls request
up/down and rotate that asset; if its direction is unknown they fall back safely.
The older `home.arrow` direction still works when the dedicated glyph is absent.
Missing, null, unavailable or failed images fall back without empty touch targets.
Older Apps ignore these new icon names and keep native controls; schemaVersion stays 1.
Do not guess a minimum released App version or claim an unpublished extension is live.

## Artwork slots

| Slot | Purpose and constraints |
| --- | --- |
| `home.wallpaper` / `shell.wallpaper` | Quiet full-scene ground; Home overrides shared wallpaper |
| `home.artwork` | Shared fixed foreground character, with optional homeComposition profiles |
| `home.bots.artwork` | Shared original-color Bots illustration; management inherits only when its resolved artwork is undefined |
| `home.reply.artwork` | Wordless Home reply/continue action image |
| `home.bot-manage.artwork` | Wordless Bot management action image |
| `home.session-create.artwork` | Wordless new-session action image |
| `home.composer.background` | Optional quiet illustration inside the Home reply field |
| `home.composer.decoration` | Optional bounded noninteractive overhang above the reply field |
| `navigation.background`, `actions.background` | Existing control surfaces, only where that surface is rendered |
| `cards.decoration`, `tabs.background` | Existing consumers only; borderless rows do not need a panel |
| `empty.artwork`, `launch.artwork` | Empty/startup illustrations, separate from Bot identity |

See [Home composition and illustrated actions](home-composition.md) for the exact
profile precedence, responsive behavior, action sizing and fallback contract. Borderless designs use
composition, typography and spacing; artwork cannot add chrome, reserve layout height,
obscure labels, or receive touches. Full-scene wallpapers already containing the
character should not also place a duplicate foreground. Do not encode navigation
placement in a theme.

Custom Bot avatars belong to Bot data, not theme slots. `home.bots` represents the
destination, not every Bot's identity. Avatar UI in the concept boards is pending
separate implementation; retain initials until supported. A terminal-sheet mascot
in a mockup is also a proposal, not an existing artwork slot.

## Authoring and verification

The CLI scaffold exposes optional icon roles as null, leaving native fallbacks usable
without adding placeholder artwork or increasing the asset count. Authors opt in only
for glyphs they actually draw. Existing published packs need no migration.

Run the updated CLI's validate and contrast commands, then
`check --sources --require-preview`. Verify real App rendering separately, including
absent/null/broken assets, directed disclosure, both modes, long names, large text,
keyboard/reply states and old packs. Source validation alone is not native UI evidence.

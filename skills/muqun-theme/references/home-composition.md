# Home composition and illustrated actions

## Home artwork composition

`homeComposition` is an optional top-level object with `default`, `classic`,
`editorial` and `desktop` profiles. It positions `home.artwork`; it does not choose
the application's layout or move controls. Each profile may contain the following
fields plus partial `compact` and `regular` overrides:

| Field | Values and meaning |
| --- | --- |
| `anchor` | `top-left`, `top`, `top-right`, `left`, `center`, `right`, `bottom-left`, `bottom`, `bottom-right` |
| `width`, `height` | 0.2–1.5 times the Home content viewport width/height |
| `offsetX`, `offsetY` | −0.5–0.5 times the viewport width/height; positive moves right/down |
| `fade` | `auto`, `left`, `right`, `top`, `bottom`, `none` |
| `fadeStrength` | 0–1; zero disables the fade |

Resolve fields in this order: **engine defaults → default base → default device →
selected layout base → selected layout device**. Device overrides here merge
individual placement fields, unlike decoration image overrides, which replace the
whole image. Only the active layout profile applies. No `default` or active profile
means legacy placement; an explicit empty applicable profile opts into the engine
defaults: bottom-right, width 1, height 0.72, zero offsets, auto fade, strength 0.8.
Desktop uses compact below 768 dp and regular at or above it.

The viewport excludes Desktop's persistent sidebar. The artwork is fixed behind
scrolling Home content, clipped to the content viewport, and never receives pointer
or accessibility events. Offsets and oversized boxes can intentionally extend beyond
the viewport. Prefer a full figure with safe transparent margins and a contained
fit; use cropped framing only deliberately. `fit`, `focalPoint`, `opacity`, asset and
light/dark/device image choice still belong to `home.artwork`, not the composition
profile. The composed Home renderer uses contain unless cover is explicitly authored.

`fade: "left"` dissolves **the left edge of the artwork box**, not the screen.
The other directional values follow the same convention. `auto` fades the inner,
content-facing edges according to the anchor; `none` keeps every edge intact.
Do not fade a character's face or the hands that explain a pose.

```json
{
  "homeComposition": {
    "default": { "anchor": "bottom-right", "width": 0.8, "height": 0.9, "fade": "left" },
    "classic": { "compact": { "width": 1, "offsetX": 0 } },
    "editorial": { "anchor": "bottom-left", "fade": "right" },
    "desktop": { "width": 0.5, "regular": { "offsetX": -0.02 } }
  }
}
```

This is a fragment, not a complete theme. Existing packs need no migration. Older
readers ignore this optional field and retain their previous artwork placement.
Do not claim compatibility with an untested released App or Desktop version.

## Illustrated Home actions

Four optional **decoration** slots provide wordless action artwork:

| Slot | Action | Default App artwork size | Fallback |
| --- | --- | --- | --- |
| `home.bots.artwork` | Shared Bots illustration for App/Desktop consumers | Consumer-owned bounds | Existing Bots semantic icon |
| `home.reply.artwork` | Tap opens the current Home reply panel; long-press continues the session | 64 dp | Existing reply semantic icon |
| `home.bot-manage.artwork` | Open Bot management | 44 dp | Shared `home.bots.artwork` only when undefined, then the semantic icon |
| `home.session-create.artwork` | Create a session | 40 dp | `chrome.create`, then native plus |

`home.bots.artwork` is a larger, original-color illustration. It is independent of
`icons["home.bots"]`, the existing 24 dp semantic glyph; it does not replace Bot
avatars or require a new navigation destination. A consumer keeps its own image bounds.

Resolve shared, mode and device overrides for each decoration slot first. Only when
the effective `home.bot-manage.artwork` is **undefined** may management inherit the
effective `home.bots.artwork`. Explicit null in the selected mode/device disables
management artwork and blocks this shared-image fallback. A failed dedicated image
also goes directly to the existing semantic icon, not to the shared image. Missing
or disabled shared artwork leaves the semantic control usable. The CLI preserves
these values; App/Desktop renderers perform this fallback after normal resolution.

These images retain their original colors and use contain fit. Themes may author
image dimensions using homeActionSizes; the host constrains them to available space.
Use distinct silhouettes and transparent margins; a theme can use a paper-plane
charm, a companion control badge or a new-page motif without repeating one generic
sliders image. Keep functions recognizable. Do not embed words, counters, state dots,
click targets or scripts in the artwork. Accessible labels remain localized by the
App even when the visible control has no text.

Declare the image in `assets` and reference it from `decoration`. Normal shared →
mode → device resolution applies: omitted inherits; null disables that artwork;
a responsive image replaces its whole base image. After the management-specific
shared fallback above, missing, null or failed artwork keeps the semantic icon
without disabling the action. These slots do not
customize hitboxes, gestures, navigation or terminal ANSI colors. Their
image children are noninteractive; the existing control owns the action.

The generic scaffold leaves these four slots absent until suitable action art is
authored, just as it omits the transparent composer overhang. Check both modes on
phone and tablet, including long names, large text and the opened reply panel.
Source validation and successful packaging do not establish visual quality or
native gesture correctness.

### Authored action image sizes

Optional top-level `homeActionSizes` lets an image be a wide wordless banner,
a small companion or a taller badge instead of forcing every theme into a square.
Only the four artwork slot names above are accepted as keys. Each profile accepts
`width` (16–320 dp), `height` (16–160 dp), and partial `compact`/`regular` overrides
with those same two dimensions. Resolve each dimension as **engine size → profile
base → device override**. These are image dimensions, not touch target dimensions.

For Bot management only, an absent dedicated size profile inherits the whole shared
`home.bots.artwork` size profile. An explicit empty dedicated profile blocks shared
size inheritance and uses the engine size. Sizes never override the artwork's own
null/absence rules or create a control that does not exist.

The host clamps the resolved width to the actual available row/rail width and scales
height by the same ratio, preserving proportions and containing the entire image.
It owns a minimum 44 dp touch target and keeps neighboring controls clear. No image
can author arbitrary coordinates, gestures or actions. Keep profiles at the top level:
adding size fields inside the existing strict decoration image object would make
older readers reject otherwise compatible packs.

```json
{
  "homeActionSizes": {
    "home.reply.artwork": { "width": 200, "height": 72, "compact": { "width": 160 } },
    "home.bots.artwork": { "width": 80, "height": 60 },
    "home.bot-manage.artwork": { "width": 44, "height": 44 },
    "home.session-create.artwork": { "width": 96, "height": 48 }
  }
}
```

Older readers ignore this optional top-level field and retain their default image
sizes. Preview narrow rails, compact/regular layouts and large text before shipping;
a source validator cannot verify whether the drawn silhouette remains recognizable.

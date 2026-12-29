---
"@osuki-dev/muqun-theme": patch
---

Normalize the command entry point to a package-relative bin path to avoid npm
reporting a misleading executable-removal warning. Verify the installed published command before creating
release tags; registry processing delays or a missing executable now fail the
release check instead of being hidden by an echo command.

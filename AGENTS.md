# Xvelte Docs

## Application

- This is the SvelteKit documentation site for Xvelte, Xvelte Tauri and Tauri Plugin Xvelte. Keep the site on web SSR with the Node adapter and install dependencies from the npm registry using Bun and the committed lockfile.
- Use the installed package's public `@xurxomf/xvelte` components for the entire site UI. When a documentation pattern repeats, compose those primitives into a reusable Svelte component and share it across pages for consistency. Each page owns its content and can arrange those components as needed.
- Read the [Xvelte skill](.agents/skills/xvelte/SKILL.md) before working on the UI. Verify imports, props and types against the installed package. The site also serves as a visual example of the public API.
- Cover native integrations with code samples and instructions for running them in a native app. Keep Tauri packages out of the documentation site's runtime dependencies.

## Routes and navigation

- Use static, filesystem-defined routes throughout the site. Use literal directory names at every route level and give each page or topic its own `+page.svelte`. This applies to every route, including product landing pages, category indexes, API references and guides. Serve these routes with SSR.
- Give each product a top-level namespace. Use `/xvelte` and `/xvelte-tauri` today. A future product can use the same structure under its own namespace, such as `/xvelte-electron`.
- Keep shared navigation and product metadata in the shared layout and documentation modules.
- Use `/<product>/<category>/<topic>` for documentation. Use categories that match what the package exposes, such as `components`, `hooks`, `styles` and `classes`. Give groups such as `file-system` their own level where needed. Keep category names and meanings consistent across products.
- Use `installation` for setup and `guides` for complete tasks that bring several APIs together. Link from guides to the relevant API pages. Show categories in navigation when they contain content.
- Give Tauri Plugin Xvelte its own group in the Xvelte Tauri navigation. Keep Rust crate installation, TypeScript bindings and native configuration in the plugin docs, and link there from Xvelte Tauri tutorials that need them.
- Use a shared documentation layout built with Xvelte. Use the same ordered page metadata for the sidebar and page links. Use the page's heading hierarchy for the table of contents when the article is long enough to need one.

| Route | Purpose |
| --- | --- |
| `/xvelte/installation/web-ssr` | Install Xvelte in a web app with SSR |
| `/xvelte/components/button` | Button usage, demos and API |
| `/xvelte/styles/theme` | Theme API |
| `/xvelte/guides/app-customization` | Walk through customizing an app |
| `/xvelte-tauri/classes/file-system/file` | File class API |
| `/xvelte-tauri/plugin/installation` | Install the standalone Rust plugin and TypeScript bindings |
| `/xvelte-tauri/guides/manage-files` | Walk through file management in a Tauri app |

## Page and example format

- Author documentation pages in `+page.svelte` using translated messages. Keep the text short and useful. Follow the example-led documentation structure of shadcn-svelte and use Xvelte's own visual design and components.
- Start an API page with a title, a one-sentence description and a primary demo with copyable code. Follow with the minimum setup or import details when useful, then a few named examples that cover distinct use cases. End with the public exports and props, including types and defaults where applicable.
- For components that forward native HTML attributes, list the component props in the API table and link to the base element's HTML reference below it.
- Use Xvelte's Code Block and highlighting hook with the source language for code samples.
- Keep examples short and focused on the API being demonstrated. Use literals or direct message calls for labels. Add props, types, state and helpers only when they help explain the example.
- Show each exported component part in at least one example on its API page.
- Put each live example in a nearby `example-<name>.svelte` file. Import it as a Svelte component for the demo and use it as the source for the copyable code. Inline the translated text of direct, parameterless message calls in the displayed code so the example can be pasted into another SvelteKit project.
- Give native examples the prerequisites and context they need to run in a Tauri app. Cover native behavior with source snippets and explain the expected result.

## Localization

- Support English (`en`), Spanish (`es`) and Galician (`gl`) from the first documentation page. Keep visible copy in message catalogs, including navigation, headings, descriptions, metadata, API explanations and demo labels. Keep package names, imports, props, commands and other API identifiers as written.
- Use the installed Xvelte CLI's `generate-locales` command to export the library keys. Translate library messages in the site catalogs and pass the active locale and messages through Xvelte's `LocalizationProvider` at the root.

## Theme editor

- Keep a single `ThemeManager` and `ThemeWatcher` in the root layout. Use a Xvelte `Sheet` opened from the shared header to expose theme settings through that same manager.
- Let readers choose a built-in preset, select light, dark or system mode, and edit a custom theme. Use Xvelte semantic style tokens throughout the site so theme changes apply immediately to the documentation and live demos.

## Validation

- Use the Button reference as the first complete example of the page format. Verify the three locales, the live examples, the copyable code, the API section and the theme editor with that page before expanding the catalog.
- Run `bun run check` and `bun run build` for implementation changes. See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup and production validation.

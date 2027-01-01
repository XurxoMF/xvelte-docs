<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleMultiple from "./example-multiple.svelte";
	import multipleSource from "./example-multiple.svelte?raw";
	import ExampleRelease from "./example-release.svelte";
	import releaseSource from "./example-release.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport { shortcut } from "@xurxomf/xvelte/attachments/shortcut";',
		'<\/script>'
	].join("\n");

	const signature = [
		'import type { Attachment } from "svelte/attachments";',
		'import type { Shortcut } from "@xurxomf/xvelte/attachments/shortcut";',
		'',
		'declare function shortcut(options: Shortcut | Shortcut[]): Attachment<Window>;'
	].join("\n");
</script>

<DocsArticle title="shortcut" description={m.shortcut_description()} showToc>
	<Typography.P>{m.shortcut_basic_hint()}</Typography.P>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.shortcut_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="multiple">{m.shortcut_multiple()}</Typography.H3>
			<Typography.P>{m.shortcut_multiple_detail()}</Typography.P>
			<DocsExample source={multipleSource} filename="example-multiple.svelte">
				<ExampleMultiple />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="release">{m.shortcut_release()}</Typography.H3>
			<Typography.P>{m.shortcut_release_detail()}</Typography.P>
			<DocsExample source={releaseSource} filename="example-release.svelte">
				<ExampleRelease />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="shortcut-function">shortcut(options)</Typography.H3>
			<DocsCodeBlock source={signature} language="typescript" />
			<Typography.P>{m.shortcut_function_note()}</Typography.P>
			<Typography.P>{m.shortcut_modifier_note()}</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="shortcut-options">Shortcut</Typography.H3>
			<DocsPropsTable
				labelledBy="shortcut-options"
				rows={[
					{ name: "key", type: "string", fallback: "—", description: m.shortcut_prop_key() },
					{ name: "action", type: "(event: KeyboardEvent) => void | Promise<void>", fallback: "—", description: m.shortcut_prop_action() },
					{ name: "event", type: "ShortcutEvent", fallback: '"keydown"', description: m.shortcut_prop_event() },
					{ name: "ctrl / shift / alt / meta", type: "boolean", fallback: "false", description: m.shortcut_prop_modifiers() },
					{ name: "when", type: "(event: KeyboardEvent) => boolean", fallback: "undefined", description: m.shortcut_prop_when() },
					{ name: "preventDefault", type: "boolean", fallback: "true", description: m.shortcut_prop_prevent() },
					{ name: "stopPropagation", type: "boolean", fallback: "false", description: m.shortcut_prop_stop() }
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="shortcut-event">ShortcutEvent</Typography.H3>
			<Typography.P>{m.shortcut_event_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>

<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleSession from "./example-session.svelte";
	import sessionSource from "./example-session.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport { UseFrecency } from "@xurxomf/xvelte/hooks/use-frecency";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="UseFrecency" description={m.use_frecency_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.use_frecency_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="session">{m.use_frecency_session()}</Typography.H3>
			<Typography.P>{m.use_frecency_session_detail()}</Typography.P>
			<DocsExample source={sessionSource} filename="example-session.svelte">
				<ExampleSession />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="constructor">new UseFrecency(key, initialValue?, options?)</Typography.H3>
			<DocsPropsTable
				labelledBy="constructor"
				rows={[
					{ name: "key", type: "string", fallback: "—", description: m.use_frecency_key() },
					{ name: "initialValue", type: "FrecencyMap", fallback: "{}", description: m.use_frecency_initial() },
					{ name: "options", type: "UseFrecencyOptions", fallback: "{}", description: m.use_frecency_options() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="options">UseFrecencyOptions</Typography.H3>
			<DocsPropsTable
				labelledBy="options"
				rows={[
					{ name: "maxItems", type: "number", fallback: "undefined", description: m.use_frecency_max_items() },
					{ name: "storage", type: "\"local\" | \"session\"", fallback: "\"local\"", description: m.use_frecency_storage() },
					{ name: "syncTabs", type: "boolean", fallback: "true", description: m.use_frecency_sync_tabs() },
					{ name: "serializer", type: "{ serialize: (value: FrecencyMap) => string; deserialize: (value: string) => FrecencyMap | undefined }", fallback: "JSON", description: m.use_frecency_serializer() },
					{ name: "connected", type: "boolean", fallback: "true", description: m.use_frecency_connected() },
					{ name: "window", type: "Window & typeof globalThis", fallback: "Global window", description: m.use_frecency_window() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="members">{m.use_frecency_members()}</Typography.H3>
			<Typography.P>{m.use_frecency_members_detail()}</Typography.P>
			<DocsPropsTable
				labelledBy="members"
				rows={[
					{ name: "items", type: "string[]", fallback: "[]", description: m.use_frecency_items() },
					{ name: "use(key)", type: "(key: string) => void", fallback: "—", description: m.use_frecency_use() },
					{ name: "clear()", type: "() => void", fallback: "—", description: m.use_frecency_clear() },
					{ name: "FrecencyMap", type: "Record<string, FrecencyItem>", fallback: "—", description: m.use_frecency_type_map() },
					{ name: "FrecencyItem", type: "{ uses: number; lastUsage: number }", fallback: "—", description: m.use_frecency_type_item() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

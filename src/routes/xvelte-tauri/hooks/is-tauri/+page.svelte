<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";

	const runSource = [
		"bun add @xurxomf/xvelte-tauri",
		"bun tauri dev"
	].join("\n");

	const importSource = [
		'<script lang="ts">',
		'\timport { IsTauri } from "@xurxomf/xvelte-tauri/hooks/is-tauri";',
		'<\/script>'
	].join("\n");

	const exampleSource = [
		'<script lang="ts">',
		'\timport * as Typography from "@xurxomf/xvelte/components/typography";',
		'\timport { IsTauri } from "@xurxomf/xvelte-tauri/hooks/is-tauri";',
		'',
		'\tconst isTauri = new IsTauri().current;',
		'<\/script>',
		'',
		'<Typography.P>{isTauri ? "Tauri" : "Web"}</Typography.P>'
	].join("\n");
</script>

<DocsArticle title="IsTauri" description={m.is_tauri_description()}>
	<section class="space-y-3">
		<Typography.H2 id="runtime">{m.is_tauri_example()}</Typography.H2>
		<Typography.P>{m.is_tauri_setup()}</Typography.P>
		<DocsCodeBlock source={exampleSource} language="svelte" filename="Runtime.svelte" />
	</section>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.is_tauri_run()}</Typography.P>
		<DocsCodeBlock source={runSource} language="bash" />
		<Typography.P>
			<Typography.Link href={localizeHref("/xvelte-tauri/installation/tauri-web-spa")}>
				{m.is_tauri_installation()}
			</Typography.Link>
		</Typography.P>
	</section>

	<section class="space-y-3">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.is_tauri_ssr()}</Typography.P>
		<DocsPropsTable
			labelledBy="api"
			rows={[
				{ name: "new IsTauri()", type: "new () => IsTauri", fallback: "—", description: m.is_tauri_constructor() },
				{ name: "current", type: "boolean", fallback: "false (SSR)", description: m.is_tauri_current() },
			]}
		/>
	</section>
</DocsArticle>

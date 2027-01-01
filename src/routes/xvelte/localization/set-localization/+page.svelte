<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleReactive from "./example-reactive.svelte";
	import reactiveSource from "./example-reactive.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport { setLocalization } from "@xurxomf/xvelte/localization";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="setLocalization" description={m.localization_set_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.localization_set_init()}</Typography.P>
		<Typography.P>
			<Typography.Link href={localizeHref("/xvelte/localization/localization-provider")}>LocalizationProvider</Typography.Link>
		</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="reactive">{m.localization_set_reactive()}</Typography.H3>
			<Typography.P>{m.localization_set_reactive_detail()}</Typography.P>
			<DocsExample source={reactiveSource} filename="example-reactive.svelte">
				<ExampleReactive />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-3">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.H3 id="options">setLocalization(options: LocalizationOptions): Localization</Typography.H3>
		<DocsPropsTable
			labelledBy="options"
			rows={[
				{ name: "locale", type: "string", fallback: '"en"', description: m.localization_option_locale() },
				{ name: "messages", type: "Partial<XvelteMessages>", fallback: "undefined", description: m.localization_option_messages() },
			]}
		/>
		<Typography.P>{m.localization_set_return()}</Typography.P>
		<Typography.P>
			<Typography.Link href={localizeHref("/xvelte/localization/get-localization")}>getLocalization</Typography.Link>
		</Typography.P>
	</section>
</DocsArticle>

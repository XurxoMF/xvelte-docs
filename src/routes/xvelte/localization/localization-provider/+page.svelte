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

	const importSource = [
		'<script lang="ts">',
		'\timport { LocalizationProvider } from "@xurxomf/xvelte/localization";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="LocalizationProvider" description={m.localization_provider_description()}>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.localization_provider_demo()}</Typography.P>
	</section>

	<section class="space-y-3">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.H3 id="props">LocalizationProviderProps</Typography.H3>
		<DocsPropsTable
			labelledBy="props"
			rows={[
				{ name: "locale", type: "string", fallback: '"en"', description: m.localization_option_locale() },
				{ name: "messages", type: "Partial<XvelteMessages>", fallback: "undefined", description: m.localization_option_messages() },
				{ name: "children", type: "Snippet", fallback: "undefined", description: m.localization_provider_children() },
			]}
		/>
		<Typography.P>{m.localization_provider_update()}</Typography.P>
		<Typography.P>
			<Typography.Link href={localizeHref("/xvelte/localization/get-localization")}>getLocalization</Typography.Link>
		</Typography.P>
	</section>
</DocsArticle>

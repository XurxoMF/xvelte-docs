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
	import ExampleLanguage from "./example-language.svelte";
	import languageSource from "./example-language.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport { useHighlightedCode } from "@xurxomf/xvelte/hooks/use-highlighted-code";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="useHighlightedCode" description={m.use_highlighted_code_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.use_highlighted_code_setup()}</Typography.P>
		<Typography.P><Typography.Link href={localizeHref("/xvelte/components/code-block")}>{m.use_highlighted_code_related()}</Typography.Link></Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="language">{m.use_highlighted_code_language()}</Typography.H3>
			<Typography.P>{m.use_highlighted_code_language_detail()}</Typography.P>
			<DocsExample source={languageSource} filename="example-language.svelte">
				<ExampleLanguage />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="function">useHighlightedCode(value, language)</Typography.H3>
			<Typography.P>{m.use_highlighted_code_function_detail()}</Typography.P>
			<DocsPropsTable
				labelledBy="function"
				rows={[
					{ name: "value", type: "() => string", fallback: "—", description: m.use_highlighted_code_value() },
					{ name: "language", type: "() => string", fallback: "—", description: m.use_highlighted_code_language_arg() },
					{ name: "get current", type: "HighlightedLine[]", fallback: "—", description: m.use_highlighted_code_current() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="types">{m.use_highlighted_code_types()}</Typography.H3>
			<DocsPropsTable
				labelledBy="types"
				rows={[
					{ name: "HighlightedLine", type: "string | HighlightedToken[]", fallback: "—", description: m.use_highlighted_code_type_line() },
					{ name: "HighlightedToken", type: "{ content: string; style?: string; class?: string }", fallback: "—", description: m.use_highlighted_code_type_token() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

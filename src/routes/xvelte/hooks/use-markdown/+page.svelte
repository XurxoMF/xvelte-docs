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
	import ExampleAst from "./example-ast.svelte";
	import astSource from "./example-ast.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport { UseMarkdown, parseMarkdown } from "@xurxomf/xvelte/hooks/use-markdown";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="UseMarkdown" description={m.use_markdown_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<div data-toc-ignore>
			<ExampleBasic />
		</div>
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.use_markdown_setup()}</Typography.P>
		<Typography.P><Typography.Link href={localizeHref("/xvelte/components/markdown")}>{m.use_markdown_related()}</Typography.Link></Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="ast">{m.use_markdown_ast()}</Typography.H3>
			<Typography.P>{m.use_markdown_ast_detail()}</Typography.P>
			<DocsExample source={astSource} filename="example-ast.svelte">
				<ExampleAst />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="constructor">UseMarkdown</Typography.H3>
			<DocsPropsTable
				labelledBy="constructor"
				rows={[
					{ name: "new UseMarkdown(source?)", type: "new (source?: string) => UseMarkdown", fallback: "\"\"", description: m.use_markdown_constructor() },
					{ name: "source", type: "string", fallback: "\"\"", description: m.use_markdown_source() },
					{ name: "get current", type: "MarkdownAst", fallback: "—", description: m.use_markdown_current() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="parse-markdown">parseMarkdown(source)</Typography.H3>
			<DocsPropsTable
				labelledBy="parse-markdown"
				rows={[
					{ name: "source", type: "string", fallback: "—", description: m.use_markdown_parse_source() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="metadata">{m.use_markdown_metadata()}</Typography.H3>
			<DocsPropsTable
				labelledBy="metadata"
				rows={[
					{ name: "MarkdownAst", type: "mdast.Root", fallback: "—", description: m.use_markdown_ast_type() },
					{ name: "MarkdownAlertKind", type: "\"note\" | \"tip\" | \"important\" | \"warning\" | \"caution\"", fallback: "—", description: m.use_markdown_alert_kind() },
					{ name: "data.headingId", type: "string | undefined", fallback: "undefined", description: m.use_markdown_heading_id() },
					{ name: "data.alert", type: "MarkdownAlertKind | undefined", fallback: "undefined", description: m.use_markdown_alert() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

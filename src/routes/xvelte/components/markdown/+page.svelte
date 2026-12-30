<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleNotes from "./example-notes.svelte";
	import notesSource from "./example-notes.svelte?raw";
	import ExampleLive from "./example-live.svelte";
	import liveSource from "./example-live.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Markdown from "@xurxomf/xvelte/components/markdown";',
		'\timport { parseMarkdown } from "@xurxomf/xvelte/hooks/use-markdown";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="Markdown" description={m.markdown_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.markdown_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="notes">{m.markdown_notes()}</Typography.H3>
			<Typography.P>{m.markdown_notes_detail()}</Typography.P>
			<DocsExample source={notesSource} filename="example-notes.svelte">
				<ExampleNotes />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="live">{m.markdown_live()}</Typography.H3>
			<Typography.P>{m.markdown_live_detail()}</Typography.P>
			<DocsExample source={liveSource} filename="example-live.svelte">
				<ExampleLive />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.markdown_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.markdown_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "ast", type: "MarkdownAst", fallback: "—", description: m.markdown_prop_ast() },
					{ name: "showCopyButton", type: "boolean", fallback: "true", description: m.markdown_prop_copy() },
					{ name: "leadingIntroduction", type: "boolean", fallback: "true", description: m.markdown_prop_leading() },
					{ name: "html", type: '"sanitize" | "trusted"', fallback: '"sanitize"', description: m.markdown_prop_html() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="formats">{m.markdown_formats()}</Typography.H3>
			<Typography.P>{m.markdown_formats_detail()}</Typography.P>
			<Typography.P>
				{m.markdown_formats_spec()}
				<Typography.Link href="https://github.github.com/gfm/">GitHub Flavored Markdown</Typography.Link>
			</Typography.P>
		</section>
	</section>
</DocsArticle>

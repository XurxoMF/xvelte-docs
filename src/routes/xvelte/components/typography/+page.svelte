<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleHeadings from "./example-headings.svelte";
	import headingsSource from "./example-headings.svelte?raw";
	import ExampleInline from "./example-inline.svelte";
	import inlineSource from "./example-inline.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Typography from "@xurxomf/xvelte/components/typography";',
		'<\/script>'
	].join("\n");

	const headingAttributes = {
		element: "<h1>–<h6>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements#attributes"
	};

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const pAttributes = {
		element: "<p>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p#attributes"
	};

	const aAttributes = {
		element: "<a>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#attributes"
	};

	const blockquoteAttributes = {
		element: "<blockquote>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/blockquote#attributes"
	};

	const codeAttributes = {
		element: "<code>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/code#attributes"
	};
</script>

<DocsArticle title="Typography" description={m.typography_description()} showToc>
	<div data-toc-ignore>
		<DocsExample source={basicSource} filename="example-basic.svelte">
			<ExampleBasic />
		</DocsExample>
	</div>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.typography_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="headings">{m.typography_headings()}</Typography.H3>
			<Typography.P>{m.typography_headings_detail()}</Typography.P>
			<div data-toc-ignore>
				<DocsExample source={headingsSource} filename="example-headings.svelte">
					<ExampleHeadings />
				</DocsExample>
			</div>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="inline">{m.typography_inline()}</Typography.H3>
			<Typography.P>{m.typography_inline_detail()}</Typography.P>
			<div data-toc-ignore>
				<DocsExample source={inlineSource} filename="example-inline.svelte">
					<ExampleInline />
				</DocsExample>
			</div>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="prose">Prose</Typography.H3>
			<Typography.P>{m.typography_prose_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="prose"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="heading-api">H1 / H2 / H3 / H4 / H5 / H6</Typography.H3>
			<Typography.P>{m.typography_heading_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="heading-api"
				native={headingAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.table_prop_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="paragraphs">P / Leading</Typography.H3>
			<Typography.P>{m.typography_paragraph_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="paragraphs"
				native={pAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.table_prop_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="link">Link</Typography.H3>
			<Typography.P>{m.typography_link_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="link"
				native={aAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.table_prop_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="blockquote">Blockquote</Typography.H3>
			<Typography.P>{m.typography_quote_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="blockquote"
				native={blockquoteAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.table_prop_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="inline-code">InlineCode</Typography.H3>
			<Typography.P>{m.typography_code_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="inline-code"
				native={codeAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.table_prop_ref() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

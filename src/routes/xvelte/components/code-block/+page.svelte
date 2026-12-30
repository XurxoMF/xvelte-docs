<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleNumbers from "./example-numbers.svelte";
	import numbersSource from "./example-numbers.svelte?raw";
	import ExampleDiff from "./example-diff.svelte";
	import diffSource from "./example-diff.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as CodeBlock from "@xurxomf/xvelte/components/code-block";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};
</script>

<DocsArticle title="Code Block" description={m.code_block_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.code_block_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="numbers">{m.code_block_numbers()}</Typography.H3>
			<Typography.P>{m.code_block_numbers_detail()}</Typography.P>
			<DocsExample source={numbersSource} filename="example-numbers.svelte">
				<ExampleNumbers />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="diff">{m.code_block_diff()}</Typography.H3>
			<Typography.P>{m.code_block_diff_detail()}</Typography.P>
			<DocsExample source={diffSource} filename="example-diff.svelte">
				<ExampleDiff />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.code_block_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "variant", type: "RootVariants", fallback: '"default"', description: m.code_block_prop_variant() },
					{ name: "size", type: "RootSizes", fallback: '"default"', description: m.code_block_prop_size() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="header-title-actions-footer">Header / Title / Actions / Footer</Typography.H3>
			<Typography.P>{m.code_block_parts()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="copybutton">CopyButton</Typography.H3>
			<Typography.P>{m.code_block_copy_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="copybutton"
				native={buttonAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.code_block_prop_value() },
					{ name: "variant", type: "Button.RootVariants", fallback: '"ghost"', description: m.code_block_prop_copy_variant() },
					{ name: "size", type: "Button.RootSizes", fallback: '"icon-xs"', description: m.code_block_prop_copy_size() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "code", type: "string", fallback: "undefined", description: m.code_block_prop_code() },
					{ name: "wrap", type: "boolean", fallback: "false", description: m.code_block_prop_wrap() },
					{ name: "lineNumbers", type: "boolean", fallback: "false", description: m.code_block_prop_numbers() },
					{ name: "startLine", type: "number", fallback: "1", description: m.code_block_prop_start_line() },
					{ name: "viewportProps", type: 'ContentProps["viewportProps"]', fallback: "undefined", description: m.code_block_prop_viewport() },
					{ name: "horizontalScrollbarProps / verticalScrollbarProps", type: "ScrollArea scrollbar props", fallback: "undefined", description: m.code_block_prop_scrollbars() },
					{ name: "viewportRef", type: "HTMLDivElement | null", fallback: "null", description: m.code_block_prop_viewport_ref() },
					{ name: "preRef", type: "HTMLPreElement | null", fallback: "null", description: m.code_block_prop_pre_ref() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="line">Line</Typography.H3>
			<DocsPropsTable
				labelledBy="line"
				native={spanAttributes}
				rows={[
					{ name: "code", type: "string | LineToken[]", fallback: "undefined", description: m.code_block_prop_line_code() },
					{ name: "variant", type: "LineVariants", fallback: '"default"', description: m.code_block_prop_line_variant() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="rootvariants-linevariants">rootVariants / lineVariants</Typography.H3>
			<Typography.P>{m.code_block_helpers()}</Typography.P>
		</section>
	</section>
</DocsArticle>

<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleHorizontal from "./example-horizontal.svelte";
	import horizontalSource from "./example-horizontal.svelte?raw";
	import ExampleBoth from "./example-both.svelte";
	import bothSource from "./example-both.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as ScrollArea from "@xurxomf/xvelte/components/scroll-area";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Scroll Area" description={m.scroll_area_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.scroll_area_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="horizontal">{m.scroll_area_horizontal()}</Typography.H3>
			<Typography.P>{m.scroll_area_horizontal_detail()}</Typography.P>
			<DocsExample source={horizontalSource} filename="example-horizontal.svelte">
				<ExampleHorizontal />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="both">{m.scroll_area_both()}</Typography.H3>
			<Typography.P>{m.scroll_area_both_detail()}</Typography.P>
			<DocsExample source={bothSource} filename="example-both.svelte">
				<ExampleBoth />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.scroll_area_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "type", type: "\"hover\" | \"scroll\" | \"auto\" | \"always\"", fallback: "\"hover\"", description: m.scroll_area_prop_type() },
					{ name: "scrollHideDelay", type: "number", fallback: "600", description: m.scroll_area_prop_delay() },
					{ name: "dir", type: "\"ltr\" | \"rtl\"", fallback: "—", description: m.scroll_area_prop_dir() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="viewport">Viewport</Typography.H3>
			<Typography.P>{m.scroll_area_viewport_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="viewport"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="scrollbars">ScrollbarVertical / ScrollbarHorizontal</Typography.H3>
			<Typography.P>{m.scroll_area_scrollbar_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="scrollbars"
				native={divAttributes}
				rows={[
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.scroll_area_prop_force_mount() },
					{ name: "thumbProps", type: "VerticalThumbProps | HorizontalThumbProps", fallback: "{}", description: m.scroll_area_prop_thumb() },
					{ name: "thumbRef", type: "HTMLDivElement | null", fallback: "null", description: m.scroll_area_prop_thumb_ref() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="thumb-types">VerticalThumbProps / HorizontalThumbProps</Typography.H3>
			<Typography.P>{m.scroll_area_thumb_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>

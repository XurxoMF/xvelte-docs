<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleLinks from "./example-links.svelte";
	import linksSource from "./example-links.svelte?raw";
	import ExampleHeaderFooter from "./example-header-footer.svelte";
	import headerFooterSource from "./example-header-footer.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Item from "@xurxomf/xvelte/components/item";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const pAttributes = {
		element: "<p>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p#attributes"
	};
</script>

<DocsArticle title="Item" description={m.item_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.item_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="links">{m.item_links()}</Typography.H3>
			<Typography.P>{m.item_links_detail()}</Typography.P>
			<DocsExample source={linksSource} filename="example-links.svelte">
				<ExampleLinks />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="header-footer">{m.item_header_footer()}</Typography.H3>
			<Typography.P>{m.item_header_footer_detail()}</Typography.P>
			<Typography.P>
				{m.docs_sample_pattern()}
				<Typography.Link href="/samples/pattern.webp" download="pattern.webp">pattern.webp</Typography.Link>
			</Typography.P>
			<DocsExample source={headerFooterSource} filename="example-header-footer.svelte">
				<ExampleHeaderFooter />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.item_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.item_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "variant", type: '"default" | "outline" | "muted"', fallback: '"default"', description: m.item_prop_variant() },
					{ name: "size", type: '"default" | "sm" | "xs"', fallback: '"default"', description: m.item_prop_size() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.item_prop_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.item_prop_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group">Group</Typography.H3>
			<Typography.P>{m.item_group_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="group"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="separator">Separator</Typography.H3>
			<DocsPropsTable
				labelledBy="separator"
				native={divAttributes}
				rows={[
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.field_prop_separator_orientation() },
					{ name: "decorative", type: "boolean", fallback: "false", description: m.field_prop_decorative() },
					{ name: "child", type: 'SeparatorProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="header-footer-api">Header / Footer</Typography.H3>
			<Typography.P>{m.item_header_footer_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="header-footer-api"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="layout-parts">Content / Title / Actions</Typography.H3>
			<Typography.P>{m.item_layout_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="layout-parts"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="description">Description</Typography.H3>
			<Typography.P>{m.item_description_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="description"
				native={pAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.field_ref_paragraph() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="media">Media</Typography.H3>
			<DocsPropsTable
				labelledBy="media"
				native={divAttributes}
				rows={[
					{ name: "variant", type: '"default" | "icon" | "image"', fallback: '"default"', description: m.item_prop_media() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="variants-api">rootVariants / mediaVariants</Typography.H3>
			<Typography.P>{m.item_helpers_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>

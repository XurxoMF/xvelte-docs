<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleSizes from "./example-sizes.svelte";
	import sizesSource from "./example-sizes.svelte?raw";
	import ExampleIcon from "./example-icon.svelte";
	import iconSource from "./example-icon.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Toggle from "@xurxomf/xvelte/components/toggle";',
		'<\/script>'
	].join("\n");

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};
</script>

<DocsArticle title="Toggle" description={m.toggle_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.toggle_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="sizes">{m.toggle_sizes()}</Typography.H3>
			<Typography.P>{m.toggle_sizes_detail()}</Typography.P>
			<DocsExample source={sizesSource} filename="example-sizes.svelte">
				<ExampleSizes />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="icon">{m.toggle_icon()}</Typography.H3>
			<Typography.P>{m.toggle_icon_detail()}</Typography.P>
			<DocsExample source={iconSource} filename="example-icon.svelte">
				<ExampleIcon />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.toggle_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={buttonAttributes}
				rows={[
					{ name: "pressed", type: "boolean", fallback: "false", description: m.toggle_prop_pressed() },
					{ name: "onPressedChange", type: "(pressed: boolean) => void", fallback: "undefined", description: m.toggle_prop_change() },
					{ name: "variant", type: "RootVariants", fallback: '"default"', description: m.toggle_prop_variant() },
					{ name: "size", type: "RootSizes", fallback: '"default"', description: m.toggle_prop_size() },
					{ name: "children", type: 'RootProps["children"]', fallback: "undefined", description: m.toggle_prop_children() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.toggle_prop_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="root-variants">rootVariants</Typography.H3>
			<Typography.P>{m.toggle_helper_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>

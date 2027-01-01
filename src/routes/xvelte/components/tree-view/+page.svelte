<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleControlled from "./example-controlled.svelte";
	import controlledSource from "./example-controlled.svelte?raw";
	import ExampleIcons from "./example-icons.svelte";
	import iconsSource from "./example-icons.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as TreeView from "@xurxomf/xvelte/components/tree-view";',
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
</script>

<DocsArticle title="Tree View" description={m.tree_view_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.tree_view_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="controlled">{m.tree_view_controlled()}</Typography.H3>
			<Typography.P>{m.tree_view_controlled_detail()}</Typography.P>
			<DocsExample source={controlledSource} filename="example-controlled.svelte">
				<ExampleControlled />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="icons">{m.tree_view_icons()}</Typography.H3>
			<Typography.P>{m.tree_view_icons_detail()}</Typography.P>
			<DocsExample source={iconsSource} filename="example-icons.svelte">
				<ExampleIcons />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.tree_view_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="folder">Folder</Typography.H3>
			<Typography.P>{m.tree_view_folder_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="folder"
				rows={[
					{ name: "name", type: "string", fallback: "—", description: m.tree_view_prop_folder_name() },
					{ name: "open", type: "boolean", fallback: "true", description: m.tree_view_prop_open() },
					{ name: "icon", type: "Snippet<[{ name: string; open: boolean }]>", fallback: "undefined", description: m.tree_view_prop_folder_icon() },
					{ name: "class", type: "string", fallback: "undefined", description: m.tree_view_prop_folder_class() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="file">File</Typography.H3>
			<Typography.P>{m.tree_view_file_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="file"
				native={buttonAttributes}
				rows={[
					{ name: "name", type: "string", fallback: "—", description: m.tree_view_prop_file_name() },
					{ name: "icon", type: "Snippet<[{ name: string }]>", fallback: "undefined", description: m.tree_view_prop_file_icon() },
					{ name: "ref", type: "HTMLButtonElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

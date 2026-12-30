<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleVertical from "./example-vertical.svelte";
	import verticalSource from "./example-vertical.svelte?raw";
	import ExamplePosition from "./example-position.svelte";
	import positionSource from "./example-position.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as FloatingMenu from "@xurxomf/xvelte/components/floating-menu";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const positionsSource = [
		'type RootPositions =',
		'\t| "top-left" | "top" | "top-right"',
		'\t| "left" | "right"',
		'\t| "bottom-left" | "bottom" | "bottom-right";'
	].join("\n");
</script>

<DocsArticle title="Floating Menu" description={m.floating_menu_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.floating_menu_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="vertical">{m.floating_menu_vertical()}</Typography.H3>
			<Typography.P>{m.floating_menu_vertical_detail()}</Typography.P>
			<DocsExample source={verticalSource} filename="example-vertical.svelte">
				<ExampleVertical />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="position">{m.floating_menu_position()}</Typography.H3>
			<Typography.P>{m.floating_menu_position_detail()}</Typography.P>
			<DocsExample source={positionSource} filename="example-position.svelte">
				<ExamplePosition />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.floating_menu_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.floating_menu_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "position", type: "RootPositions", fallback: '"bottom-right"', description: m.floating_menu_prop_position() },
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.floating_menu_prop_orientation() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
			<DocsCodeBlock source={positionsSource} language="typescript" />
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group">Group</Typography.H3>
			<Typography.P>{m.floating_menu_group_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="group"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

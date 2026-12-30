<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleSpeed from "./example-speed.svelte";
	import speedSource from "./example-speed.svelte?raw";
	import ExampleButtons from "./example-buttons.svelte";
	import buttonsSource from "./example-buttons.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as HorizontalScroll from "@xurxomf/xvelte/components/horizontal-scroll";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Horizontal Scroll" description={m.horizontal_scroll_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.horizontal_scroll_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="speed">{m.horizontal_scroll_speed()}</Typography.H3>
			<Typography.P>{m.horizontal_scroll_speed_detail()}</Typography.P>
			<DocsExample source={speedSource} filename="example-speed.svelte">
				<ExampleSpeed />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="buttons">{m.horizontal_scroll_buttons()}</Typography.H3>
			<Typography.P>{m.horizontal_scroll_buttons_detail()}</Typography.P>
			<DocsExample source={buttonsSource} filename="example-buttons.svelte">
				<ExampleButtons />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.horizontal_scroll_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.horizontal_scroll_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "sensitivity", type: "number", fallback: "1.5", description: m.horizontal_scroll_prop_sensitivity() },
					{ name: "damping", type: "number", fallback: "0.1", description: m.horizontal_scroll_prop_damping() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
			<Typography.P>{m.horizontal_scroll_wheel_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>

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
	import ExampleGuarded from "./example-guarded.svelte";
	import guardedSource from "./example-guarded.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Stepper from "@xurxomf/xvelte/components/stepper";',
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

<DocsArticle title="Stepper" description={m.stepper_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.stepper_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="vertical">{m.stepper_vertical()}</Typography.H3>
			<Typography.P>{m.stepper_vertical_detail()}</Typography.P>
			<DocsExample source={verticalSource} filename="example-vertical.svelte">
				<ExampleVertical />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="guarded">{m.stepper_guarded()}</Typography.H3>
			<Typography.P>{m.stepper_guarded_detail()}</Typography.P>
			<DocsExample source={guardedSource} filename="example-guarded.svelte">
				<ExampleGuarded />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.stepper_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "step", type: "number", fallback: "1", description: m.stepper_prop_step() },
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.stepper_prop_orientation() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="nav">Nav</Typography.H3>
			<Typography.P>{m.stepper_nav_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="nav"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.stepper_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item"
				native={divAttributes}
				rows={[
					{ name: "id", type: "string", fallback: "—", description: m.stepper_prop_id() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<Typography.P>{m.stepper_trigger_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLButtonElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="visual-parts">Indicator / Title / Description</Typography.H3>
			<Typography.P>{m.stepper_visual_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="visual-parts"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="separator">Separator</Typography.H3>
			<Typography.P>{m.stepper_separator_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="separator"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="controls">Previous / Next</Typography.H3>
			<Typography.P>{m.stepper_controls_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="controls"
				native={buttonAttributes}
				rows={[
					{ name: "variant", type: "Button.RootVariants", fallback: '"outline" / "default"', description: m.stepper_prop_variant() },
					{ name: "size", type: "Button.RootSizes", fallback: '"default"', description: m.stepper_prop_size() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

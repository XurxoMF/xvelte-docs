<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleDirection from "./example-direction.svelte";
	import directionSource from "./example-direction.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as ButtonHold from "@xurxomf/xvelte/components/button-hold";',
		'<\/script>'
	].join("\n");

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};
</script>

<DocsArticle title="Button Hold" description={m.button_hold_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.button_hold_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="direction">{m.button_hold_direction()}</Typography.H3>
			<Typography.P>{m.button_hold_direction_detail()}</Typography.P>
			<DocsExample source={directionSource} filename="example-direction.svelte">
				<ExampleDirection />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.button_hold_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={buttonAttributes}
				rows={[
					{ name: "duration", type: "number", fallback: "1000", description: m.button_hold_prop_duration() },
					{ name: "onComplete", type: "() => void", fallback: "undefined", description: m.button_hold_prop_complete() },
					{ name: "from", type: "HoldDirection", fallback: '"bottom"', description: m.button_hold_prop_from() },
					{ name: "fillColor", type: "string", fallback: '"bg-black/10"', description: m.button_hold_prop_fill() },
					{ name: "variant", type: "Button.RootVariants", fallback: '"default"', description: m.button_hold_prop_variant() },
					{ name: "size", type: "Button.RootSizes", fallback: '"default"', description: m.button_hold_prop_size() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.button_hold_prop_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="hold-behavior">{m.button_hold_behavior_title()}</Typography.H3>
			<Typography.P>{m.button_hold_behavior()}</Typography.P>
		</section>
	</section>
</DocsArticle>

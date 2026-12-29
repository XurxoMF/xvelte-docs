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
	import ExampleLoop from "./example-loop.svelte";
	import loopSource from "./example-loop.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Carousel from "@xurxomf/xvelte/components/carousel";',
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

<DocsArticle title="Carousel" description={m.carousel_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.carousel_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="vertical">{m.carousel_vertical()}</Typography.H3>
			<Typography.P>{m.carousel_vertical_detail()}</Typography.P>
			<DocsExample source={verticalSource} filename="example-vertical.svelte">
				<ExampleVertical />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="loop">{m.carousel_loop()}</Typography.H3>
			<Typography.P>{m.carousel_loop_detail()}</Typography.P>
			<DocsExample source={loopSource} filename="example-loop.svelte">
				<ExampleLoop />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.carousel_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.carousel_prop_orientation() },
					{ name: "opts", type: "CarouselOptions", fallback: "{}", description: m.carousel_prop_options() },
					{ name: "plugins", type: "CarouselPlugins", fallback: "[]", description: m.carousel_prop_plugins() },
					{ name: "setApi", type: "(api: CarouselAPI | undefined) => void", fallback: "undefined", description: m.carousel_prop_set_api() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.carousel_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.carousel_prop_track_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.carousel_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="previous-next">Previous / Next</Typography.H3>
			<Typography.P>{m.carousel_navigation_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="previous-next"
				native={buttonAttributes}
				rows={[
					{ name: "variant", type: "Button.RootVariants", fallback: '"outline"', description: m.carousel_prop_button_variant() },
					{ name: "size", type: "Button.RootSizes", fallback: '"icon-sm"', description: m.carousel_prop_button_size() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="getemblacontext-setemblacontext">getEmblaContext / setEmblaContext</Typography.H3>
			<Typography.P>{m.carousel_helpers()}</Typography.P>
		</section>
	</section>
</DocsArticle>

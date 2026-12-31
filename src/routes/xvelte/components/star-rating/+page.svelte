<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleHalf from "./example-half.svelte";
	import halfSource from "./example-half.svelte?raw";
	import ExampleReadonly from "./example-readonly.svelte";
	import readonlySource from "./example-readonly.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as StarRating from "@xurxomf/xvelte/components/star-rating";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Star Rating" description={m.star_rating_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.star_rating_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="half">{m.star_rating_half()}</Typography.H3>
			<Typography.P>{m.star_rating_half_detail()}</Typography.P>
			<DocsExample source={halfSource} filename="example-half.svelte">
				<ExampleHalf />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="readonly">{m.star_rating_readonly()}</Typography.H3>
			<Typography.P>{m.star_rating_readonly_detail()}</Typography.P>
			<DocsExample source={readonlySource} filename="example-readonly.svelte">
				<ExampleReadonly />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.star_rating_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "number", fallback: "0", description: m.star_rating_prop_value() },
					{ name: "onValueChange", type: "(value: number) => void", fallback: "undefined", description: m.star_rating_prop_change() },
					{ name: "min", type: "number", fallback: "0", description: m.star_rating_prop_min() },
					{ name: "max", type: "number", fallback: "5", description: m.star_rating_prop_max() },
					{ name: "allowHalf", type: "boolean", fallback: "false", description: m.star_rating_prop_half() },
					{ name: "hoverPreview", type: "boolean", fallback: "true", description: m.star_rating_prop_hover() },
					{ name: "readonly", type: "boolean", fallback: "false", description: m.star_rating_prop_readonly() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.star_rating_prop_disabled() },
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.star_rating_prop_orientation() },
					{ name: "name", type: "string", fallback: "undefined", description: m.star_rating_prop_name() },
					{ name: "required", type: "boolean", fallback: "false", description: m.star_rating_prop_required() },
					{ name: "aria-valuetext", type: "string | ((value: number, max: number) => string)", fallback: '"value out of max"', description: m.star_rating_prop_value_text() },
					{ name: "children", type: 'RootProps["children"]', fallback: "undefined", description: m.star_rating_prop_children() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.star_rating_prop_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="star">Star</Typography.H3>
			<Typography.P>{m.star_rating_star_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="star"
				native={divAttributes}
				rows={[
					{ name: "index", type: "number", fallback: "—", description: m.star_rating_prop_index() },
					{ name: "state", type: '"active" | "partial" | "inactive"', fallback: "—", description: m.star_rating_prop_state() },
					{ name: "disabled", type: "boolean | null", fallback: "false", description: m.star_rating_prop_star_disabled() },
					{ name: "child", type: 'StarProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

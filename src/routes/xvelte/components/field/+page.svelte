<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleGroup from "./example-group.svelte";
	import groupSource from "./example-group.svelte?raw";
	import ExampleError from "./example-error.svelte";
	import errorSource from "./example-error.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Field from "@xurxomf/xvelte/components/field";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const fieldsetAttributes = {
		element: "<fieldset>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset#attributes"
	};

	const legendAttributes = {
		element: "<legend>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/legend#attributes"
	};

	const labelAttributes = {
		element: "<label>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label#attributes"
	};

	const pAttributes = {
		element: "<p>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p#attributes"
	};
</script>

<DocsArticle title="Field" description={m.field_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.field_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="group">{m.field_group()}</Typography.H3>
			<Typography.P>{m.field_group_detail()}</Typography.P>
			<DocsExample source={groupSource} filename="example-group.svelte">
				<ExampleGroup />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="error">{m.field_error()}</Typography.H3>
			<Typography.P>{m.field_error_detail()}</Typography.P>
			<DocsExample source={errorSource} filename="example-error.svelte">
				<ExampleError />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.field_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="field">Field</Typography.H3>
			<Typography.P>{m.field_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="field"
				native={divAttributes}
				rows={[
					{ name: "orientation", type: '"vertical" | "horizontal" | "responsive"', fallback: '"vertical"', description: m.field_prop_orientation() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="layout">Group / Content / Title</Typography.H3>
			<Typography.P>{m.field_layout_parts()}</Typography.P>
			<DocsPropsTable
				labelledBy="layout"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="set">Set</Typography.H3>
			<Typography.P>{m.field_set_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="set"
				native={fieldsetAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLFieldSetElement | null", fallback: "null", description: m.field_ref_set() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="legend">Legend</Typography.H3>
			<DocsPropsTable
				labelledBy="legend"
				native={legendAttributes}
				rows={[
					{ name: "variant", type: '"legend" | "label"', fallback: '"legend"', description: m.field_prop_legend() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLLegendElement | null", fallback: "null", description: m.field_ref_legend() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="label">Label</Typography.H3>
			<DocsPropsTable
				labelledBy="label"
				native={labelAttributes}
				rows={[
					{ name: "child", type: 'LabelProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLLabelElement | null", fallback: "null", description: m.docs_ref_label() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="description">Description</Typography.H3>
			<Typography.P>{m.field_description_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="description"
				native={pAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLParagraphElement | null", fallback: "null", description: m.field_ref_paragraph() },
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
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="error-api">Error</Typography.H3>
			<Typography.P>{m.field_error_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="error-api"
				native={divAttributes}
				rows={[
					{ name: "errors", type: "Array<{ message?: string }>", fallback: "undefined", description: m.field_prop_errors() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.field_prop_error_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="root-variants">rootVariants</Typography.H3>
			<Typography.P>{m.field_variants()}</Typography.P>
		</section>
	</section>
</DocsArticle>

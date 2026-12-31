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
	import ExampleForm from "./example-form.svelte";
	import formSource from "./example-form.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Switch from "@xurxomf/xvelte/components/switch";',
		'<\/script>'
	].join("\n");

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};
</script>

<DocsArticle title="Switch" description={m.switch_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.switch_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="sizes">{m.switch_sizes()}</Typography.H3>
			<Typography.P>{m.switch_sizes_detail()}</Typography.P>
			<DocsExample source={sizesSource} filename="example-sizes.svelte">
				<ExampleSizes />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="form">{m.switch_form()}</Typography.H3>
			<Typography.P>{m.switch_form_detail()}</Typography.P>
			<DocsExample source={formSource} filename="example-form.svelte">
				<ExampleForm />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.switch_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={buttonAttributes}
				rows={[
					{ name: "checked", type: "boolean", fallback: "false", description: m.switch_prop_checked() },
					{ name: "onCheckedChange", type: "(checked: boolean) => void", fallback: "undefined", description: m.switch_prop_change() },
					{ name: "size", type: '"sm" | "default"', fallback: '"default"', description: m.switch_prop_size() },
					{ name: "name", type: "string", fallback: "undefined", description: m.switch_prop_name() },
					{ name: "required", type: "boolean", fallback: "false", description: m.switch_prop_required() },
					{ name: "value", type: "unknown", fallback: '"on"', description: m.switch_prop_value() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

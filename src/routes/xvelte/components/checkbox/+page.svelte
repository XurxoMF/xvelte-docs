<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleMixed from "./example-mixed.svelte";
	import mixedSource from "./example-mixed.svelte?raw";
	import ExampleForm from "./example-form.svelte";
	import formSource from "./example-form.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Checkbox from "@xurxomf/xvelte/components/checkbox";',
		'<\/script>'
	].join("\n");

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};
</script>

<DocsArticle title="Checkbox" description={m.checkbox_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.checkbox_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="mixed">{m.checkbox_mixed()}</Typography.H3>
			<Typography.P>{m.checkbox_mixed_detail()}</Typography.P>
			<DocsExample source={mixedSource} filename="example-mixed.svelte">
				<ExampleMixed />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="form">{m.checkbox_form()}</Typography.H3>
			<Typography.P>{m.checkbox_form_detail()}</Typography.P>
			<DocsExample source={formSource} filename="example-form.svelte">
				<ExampleForm />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.checkbox_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={buttonAttributes}
				rows={[
					{ name: "checked", type: "boolean", fallback: "false", description: m.checkbox_prop_checked() },
					{ name: "indeterminate", type: "boolean", fallback: "false", description: m.checkbox_prop_indeterminate() },
					{ name: "onCheckedChange", type: "(checked: boolean) => void", fallback: "undefined", description: m.checkbox_prop_on_checked() },
					{ name: "onIndeterminateChange", type: "(indeterminate: boolean) => void", fallback: "undefined", description: m.checkbox_prop_on_mixed() },
					{ name: "readonly", type: "boolean | null", fallback: "false", description: m.checkbox_prop_readonly() },
					{ name: "required", type: "boolean", fallback: "false", description: m.checkbox_prop_required() },
					{ name: "ref", type: "HTMLButtonElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

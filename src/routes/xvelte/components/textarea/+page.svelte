<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleCounter from "./example-counter.svelte";
	import counterSource from "./example-counter.svelte?raw";
	import ExampleValidation from "./example-validation.svelte";
	import validationSource from "./example-validation.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Textarea from "@xurxomf/xvelte/components/textarea";',
		'<\/script>'
	].join("\n");

	const textareaAttributes = {
		element: "<textarea>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea#attributes"
	};
</script>

<DocsArticle title="Textarea" description={m.textarea_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.textarea_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="counter">{m.textarea_counter()}</Typography.H3>
			<Typography.P>{m.textarea_counter_detail()}</Typography.P>
			<DocsExample source={counterSource} filename="example-counter.svelte">
				<ExampleCounter />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="validation">{m.textarea_validation()}</Typography.H3>
			<Typography.P>{m.textarea_validation_detail()}</Typography.P>
			<DocsExample source={validationSource} filename="example-validation.svelte">
				<ExampleValidation />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.textarea_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={textareaAttributes}
				rows={[
					{ name: "value", type: 'RootProps["value"]', fallback: "undefined", description: m.textarea_prop_value() },
					{ name: "data-slot", type: "string", fallback: '"textarea"', description: m.textarea_prop_slot() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.textarea_prop_ref() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

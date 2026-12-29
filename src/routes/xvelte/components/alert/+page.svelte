<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleDanger from "./example-danger.svelte";
	import dangerSource from "./example-danger.svelte?raw";
	import ExampleDismiss from "./example-dismiss.svelte";
	import dismissSource from "./example-dismiss.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Alert from "@xurxomf/xvelte/components/alert";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Alert" description={m.alert_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.alert_role()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="danger">{m.alert_danger()}</Typography.H3>
			<Typography.P>{m.alert_danger_detail()}</Typography.P>
			<DocsExample source={dangerSource} filename="example-danger.svelte">
				<ExampleDanger />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="dismiss">{m.alert_action()}</Typography.H3>
			<Typography.P>{m.alert_action_detail()}</Typography.P>
			<DocsExample source={dismissSource} filename="example-dismiss.svelte">
				<ExampleDismiss />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.alert_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "variant", type: "RootVariants", fallback: '"default"', description: m.alert_prop_variant() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="title-description-action">Title / Description / Action</Typography.H3>
			<Typography.P>{m.alert_parts()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="rootvariants">rootVariants</Typography.H3>
			<Typography.P>{m.alert_helper()}</Typography.P>
		</section>
	</section>
</DocsArticle>

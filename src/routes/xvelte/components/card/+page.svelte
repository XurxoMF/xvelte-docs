<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleSmall from "./example-small.svelte";
	import smallSource from "./example-small.svelte?raw";
	import ExampleAction from "./example-action.svelte";
	import actionSource from "./example-action.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Card from "@xurxomf/xvelte/components/card";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const pAttributes = {
		element: "<p>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p#attributes"
	};
</script>

<DocsArticle title="Card" description={m.card_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.card_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="small">{m.card_small()}</Typography.H3>
			<Typography.P>{m.card_small_detail()}</Typography.P>
			<DocsExample source={smallSource} filename="example-small.svelte">
				<ExampleSmall />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="action">{m.card_header_action()}</Typography.H3>
			<Typography.P>{m.card_header_action_detail()}</Typography.P>
			<DocsExample source={actionSource} filename="example-action.svelte">
				<ExampleAction />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.card_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "size", type: '"default" | "sm"', fallback: '"default"', description: m.card_prop_size() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="header-title-action">Header / Title / Action</Typography.H3>
			<Typography.P>{m.card_header_parts()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="description">Description</Typography.H3>
			<Typography.P>{m.card_description_part()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: pAttributes.element })}
				<Typography.Link href={pAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content-footer">Content / Footer</Typography.H3>
			<Typography.P>{m.card_body_parts()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>
	</section>
</DocsArticle>

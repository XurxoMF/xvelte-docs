<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleOutgoing from "./example-outgoing.svelte";
	import outgoingSource from "./example-outgoing.svelte?raw";
	import ExampleGroup from "./example-group.svelte";
	import groupSource from "./example-group.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Message from "@xurxomf/xvelte/components/message";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Message" description={m.message_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.message_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="outgoing">{m.message_outgoing()}</Typography.H3>
			<Typography.P>{m.message_outgoing_detail()}</Typography.P>
			<DocsExample source={outgoingSource} filename="example-outgoing.svelte">
				<ExampleOutgoing />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group">{m.message_group()}</Typography.H3>
			<Typography.P>{m.message_group_detail()}</Typography.P>
			<DocsExample source={groupSource} filename="example-group.svelte">
				<ExampleGroup />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.message_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "align", type: '"start" | "end"', fallback: '"start"', description: m.message_prop_align() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="body-parts">Avatar / Content</Typography.H3>
			<Typography.P>{m.message_body_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="body-parts"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="metadata">Header / Footer</Typography.H3>
			<Typography.P>{m.message_metadata_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="metadata"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="message-group">Group</Typography.H3>
			<Typography.P>{m.message_group_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="message-group"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

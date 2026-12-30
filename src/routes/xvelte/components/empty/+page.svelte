<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleAction from "./example-action.svelte";
	import actionSource from "./example-action.svelte?raw";
	import ExampleAvatar from "./example-avatar.svelte";
	import avatarSource from "./example-avatar.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Empty from "@xurxomf/xvelte/components/empty";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Empty" description={m.empty_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.empty_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="action">{m.empty_action()}</Typography.H3>
			<Typography.P>{m.empty_action_detail()}</Typography.P>
			<DocsExample source={actionSource} filename="example-action.svelte">
				<ExampleAction />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="avatar">{m.empty_avatar()}</Typography.H3>
			<Typography.P>{m.empty_avatar_detail()}</Typography.P>
			<DocsExample source={avatarSource} filename="example-avatar.svelte">
				<ExampleAvatar />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.empty_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="layout">Root / Header / Title / Description / Content</Typography.H3>
			<Typography.P>{m.empty_parts()}</Typography.P>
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
			<Typography.H3 id="media">Media</Typography.H3>
			<DocsPropsTable
				labelledBy="media"
				native={divAttributes}
				rows={[
					{ name: "variant", type: '"default" | "icon"', fallback: '"default"', description: m.empty_prop_variant() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="media-variants">mediaVariants</Typography.H3>
			<Typography.P>{m.empty_variants()}</Typography.P>
		</section>
	</section>
</DocsArticle>

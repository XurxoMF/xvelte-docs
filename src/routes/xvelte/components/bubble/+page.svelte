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
	import ExampleReactions from "./example-reactions.svelte";
	import reactionsSource from "./example-reactions.svelte?raw";
	import ExampleLink from "./example-link.svelte";
	import linkSource from "./example-link.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Bubble from "@xurxomf/xvelte/components/bubble";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Bubble" description={m.bubble_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.bubble_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="group">{m.bubble_group()}</Typography.H3>
			<Typography.P>{m.bubble_group_detail()}</Typography.P>
			<DocsExample source={groupSource} filename="example-group.svelte">
				<ExampleGroup />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="reactions">{m.bubble_reactions()}</Typography.H3>
			<Typography.P>{m.bubble_reactions_detail()}</Typography.P>
			<DocsExample source={reactionsSource} filename="example-reactions.svelte">
				<ExampleReactions />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="link">{m.bubble_link()}</Typography.H3>
			<Typography.P>{m.bubble_link_detail()}</Typography.P>
			<DocsExample source={linkSource} filename="example-link.svelte">
				<ExampleLink />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.bubble_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "variant", type: "RootVariants", fallback: '"default"', description: m.bubble_prop_variant() },
					{ name: "align", type: "RootAlignments", fallback: '"start"', description: m.bubble_prop_align() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "child", type: 'ContentProps["child"]', fallback: "undefined", description: m.bubble_prop_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.bubble_prop_content_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="reactions">Reactions</Typography.H3>
			<DocsPropsTable
				labelledBy="reactions"
				native={divAttributes}
				rows={[
					{ name: "side", type: "ReactionsSides", fallback: '"bottom"', description: m.bubble_prop_side() },
					{ name: "align", type: "ReactionsAlignments", fallback: '"end"', description: m.bubble_prop_reaction_align() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group">Group</Typography.H3>
			<Typography.P>{m.bubble_group_note()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="rootvariants-reactionsvariants">rootVariants / reactionsVariants</Typography.H3>
			<Typography.P>{m.bubble_helpers()}</Typography.P>
		</section>
	</section>
</DocsArticle>

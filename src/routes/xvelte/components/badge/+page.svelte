<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleVariants from "./example-variants.svelte";
	import variantsSource from "./example-variants.svelte?raw";
	import ExampleLink from "./example-link.svelte";
	import linkSource from "./example-link.svelte?raw";
	import ExampleIcon from "./example-icon.svelte";
	import iconSource from "./example-icon.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Badge from "@xurxomf/xvelte/components/badge";',
		'<\/script>'
	].join("\n");

	</script>

<DocsArticle title="Badge" description={m.badge_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.badge_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="variants">{m.badge_variants()}</Typography.H3>
			<Typography.P>{m.badge_variants_detail()}</Typography.P>
			<DocsExample source={variantsSource} filename="example-variants.svelte">
				<ExampleVariants />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="link">{m.badge_link()}</Typography.H3>
			<Typography.P>{m.badge_link_detail()}</Typography.P>
			<DocsExample source={linkSource} filename="example-link.svelte">
				<ExampleLink />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="icon">{m.badge_icon()}</Typography.H3>
			<Typography.P>{m.badge_icon_detail()}</Typography.P>
			<DocsExample source={iconSource} filename="example-icon.svelte">
				<ExampleIcon />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.badge_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.badge_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "variant", type: "RootVariants", fallback: '"default"', description: m.badge_prop_variant() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.badge_prop_ref() },
				]}
			/>
			<Typography.P>
				<Typography.Link href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes">
					{m.badge_span_attributes()}
				</Typography.Link>
				{" · "}
				<Typography.Link href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#attributes">
					{m.badge_anchor_attributes()}
				</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="rootvariants">rootVariants</Typography.H3>
			<Typography.P>{m.badge_helper()}</Typography.P>
		</section>
	</section>
</DocsArticle>

<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleDynamic from "./example-dynamic.svelte";
	import dynamicSource from "./example-dynamic.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport { UseToc } from "@xurxomf/xvelte/hooks/use-toc";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="UseToc" description={m.use_toc_description()}>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.use_toc_setup()}</Typography.P>
		<Typography.P><Typography.Link href={localizeHref("/xvelte/components/table-of-contents")}>{m.use_toc_related()}</Typography.Link></Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="dynamic">{m.use_toc_dynamic()}</Typography.H3>
			<Typography.P>{m.use_toc_dynamic_detail()}</Typography.P>
			<DocsExample source={dynamicSource} filename="example-dynamic.svelte">
				<ExampleDynamic />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="members">UseToc</Typography.H3>
			<Typography.P>{m.use_toc_members_detail()}</Typography.P>
			<DocsPropsTable
				labelledBy="members"
				rows={[
					{ name: "ref", type: "HTMLElement | undefined", fallback: "undefined", description: m.use_toc_ref() },
					{ name: "get current", type: "Heading[]", fallback: "[]", description: m.use_toc_current() },
					{ name: "destroy()", type: "() => void", fallback: "—", description: m.use_toc_destroy() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="heading">Heading / HeadingKind</Typography.H3>
			<DocsPropsTable
				labelledBy="heading"
				rows={[
					{ name: "index", type: "number", fallback: "—", description: m.use_toc_index() },
					{ name: "ref", type: "HTMLHeadingElement", fallback: "—", description: m.use_toc_heading_ref() },
					{ name: "kind", type: "HeadingKind", fallback: "—", description: m.use_toc_kind() },
					{ name: "id", type: "string | undefined", fallback: "undefined", description: m.use_toc_id() },
					{ name: "level", type: "number", fallback: "—", description: m.use_toc_level() },
					{ name: "label", type: "string", fallback: "—", description: m.use_toc_label() },
					{ name: "active", type: "boolean", fallback: "false", description: m.use_toc_active() },
					{ name: "children", type: "Heading[]", fallback: "[]", description: m.use_toc_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="constants">{m.use_toc_constants()}</Typography.H3>
			<DocsPropsTable
				labelledBy="constants"
				rows={[
					{ name: "INDEX_ATTRIBUTE", type: "\"data-toc-index\"", fallback: "—", description: m.use_toc_index_attr() },
					{ name: "TOC_IGNORE_ATTRIBUTE", type: "\"data-toc-ignore\"", fallback: "—", description: m.use_toc_ignore_attr() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleStatus from "./example-status.svelte";
	import statusSource from "./example-status.svelte?raw";
	import ExampleGroup from "./example-group.svelte";
	import groupSource from "./example-group.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Avatar from "@xurxomf/xvelte/components/avatar";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const imgAttributes = {
		element: "<img>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#attributes"
	};

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};
</script>

<DocsArticle title="Avatar" description={m.avatar_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.avatar_setup()}</Typography.P>
		<Typography.P>
			{m.avatar_sample()}
			<Typography.Link href="/favicon.png" download="favicon.png">favicon.png</Typography.Link>
		</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="status">{m.avatar_sizes_status()}</Typography.H3>
			<Typography.P>{m.avatar_sizes_status_detail()}</Typography.P>
			<DocsExample source={statusSource} filename="example-status.svelte">
				<ExampleStatus />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group">{m.avatar_group()}</Typography.H3>
			<Typography.P>{m.avatar_group_detail()}</Typography.P>
			<DocsExample source={groupSource} filename="example-group.svelte">
				<ExampleGroup />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.avatar_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "size", type: '"default" | "sm" | "lg"', fallback: '"default"', description: m.avatar_prop_size() },
					{ name: "loadingStatus", type: '"loading" | "loaded" | "error"', fallback: '"loading"', description: m.avatar_prop_loading() },
					{ name: "delayMs", type: "number", fallback: "0", description: m.avatar_prop_delay() },
					{ name: "onLoadingStatusChange", type: '(status: NonNullable<RootProps["loadingStatus"]>) => void', fallback: "undefined", description: m.avatar_prop_change() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="image">Image</Typography.H3>
			<Typography.P>{m.avatar_image_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="image"
				native={imgAttributes}
				rows={[
					{ name: "child", type: 'ImageProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLImageElement | null", fallback: "null", description: m.avatar_prop_ref_img() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="fallback">Fallback</Typography.H3>
			<Typography.P>{m.avatar_fallback_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="fallback"
				native={spanAttributes}
				rows={[
					{ name: "child", type: 'FallbackProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLSpanElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="badge">Badge</Typography.H3>
			<Typography.P>{m.avatar_badge_note()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: spanAttributes.element })}
				<Typography.Link href={spanAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group-groupcount">Group / GroupCount</Typography.H3>
			<Typography.P>{m.avatar_group_note()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>
	</section>
</DocsArticle>

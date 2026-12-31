<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExamplePulse from "./example-pulse.svelte";
	import pulseSource from "./example-pulse.svelte?raw";
	import ExampleVariants from "./example-variants.svelte";
	import variantsSource from "./example-variants.svelte?raw";
	import ExampleSizes from "./example-sizes.svelte";
	import sizesSource from "./example-sizes.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as StatusDot from "@xurxomf/xvelte/components/status-dot";',
		'<\/script>'
	].join("\n");

	const variantsSourceExample = [
		'import { rootVariants } from "@xurxomf/xvelte/components/status-dot";',
		'',
		'const classes = rootVariants({ variant: "warning", size: "sm" });'
	].join("\n");

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};
</script>

<DocsArticle title="Status Dot" description={m.status_dot_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.status_dot_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="pulse">{m.status_dot_pulse()}</Typography.H3>
			<Typography.P>{m.status_dot_pulse_detail()}</Typography.P>
			<DocsExample source={pulseSource} filename="example-pulse.svelte">
				<ExamplePulse />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="variants">{m.status_dot_variants()}</Typography.H3>
			<Typography.P>{m.status_dot_variants_detail()}</Typography.P>
			<DocsExample source={variantsSource} filename="example-variants.svelte">
				<ExampleVariants />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="sizes">{m.status_dot_sizes()}</Typography.H3>
			<Typography.P>{m.status_dot_sizes_detail()}</Typography.P>
			<DocsExample source={sizesSource} filename="example-sizes.svelte">
				<ExampleSizes />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.status_dot_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={spanAttributes}
				rows={[
					{ name: "variant", type: "RootVariants", fallback: '"default"', description: m.status_dot_prop_variant() },
					{ name: "size", type: "RootSizes", fallback: '"md"', description: m.status_dot_prop_size() },
					{ name: "pulse", type: "boolean", fallback: "false", description: m.status_dot_prop_pulse() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="root-variants">rootVariants</Typography.H3>
			<Typography.P>{m.status_dot_helper_note()}</Typography.P>
			<DocsCodeBlock source={variantsSourceExample} language="typescript" />
		</section>
	</section>
</DocsArticle>

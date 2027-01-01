<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleRanges from "./example-ranges.svelte";
	import rangesSource from "./example-ranges.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport { IsXs, IsSm, IsMd, IsLg, IsXl, Is2xl, IsSmaller, IsGreater } from "@xurxomf/xvelte/hooks/is-size";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="IsSize" description={m.is_size_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.is_size_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="ranges">{m.is_size_ranges()}</Typography.H3>
			<Typography.P>{m.is_size_ranges_detail()}</Typography.P>
			<DocsExample source={rangesSource} filename="example-ranges.svelte">
				<ExampleRanges />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="breakpoints">{m.is_size_breakpoints()}</Typography.H3>
			<Typography.P>{m.is_size_breakpoints_detail()}</Typography.P>
			<DocsPropsTable
				labelledBy="breakpoints"
				rows={[
					{ name: "IsXs", type: "new () => MediaQuery", fallback: "—", description: m.is_size_range_xs() },
					{ name: "IsSm", type: "new () => MediaQuery", fallback: "—", description: m.is_size_range_sm() },
					{ name: "IsMd", type: "new () => MediaQuery", fallback: "—", description: m.is_size_range_md() },
					{ name: "IsLg", type: "new () => MediaQuery", fallback: "—", description: m.is_size_range_lg() },
					{ name: "IsXl", type: "new () => MediaQuery", fallback: "—", description: m.is_size_range_xl() },
					{ name: "Is2xl", type: "new () => MediaQuery", fallback: "—", description: m.is_size_range_2xl() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="range-helpers">IsSmaller / IsGreater</Typography.H3>
			<DocsPropsTable
				labelledBy="range-helpers"
				rows={[
					{ name: "IsSmaller", type: "new (size: SizeClass) => MediaQuery", fallback: "—", description: m.is_size_smaller() },
					{ name: "IsGreater", type: "new (size: SizeClass) => MediaQuery", fallback: "—", description: m.is_size_greater() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="members">{m.is_size_members()}</Typography.H3>
			<DocsPropsTable
				labelledBy="members"
				rows={[
					{ name: "current", type: "boolean", fallback: "false (SSR)", description: m.is_size_current() },
					{ name: "min / max", type: "SizeBreakpoint | undefined", fallback: "—", description: m.is_size_bounds() },
					{ name: "SizeBreakpoint", type: "\"sm\" | \"md\" | \"lg\" | \"xl\" | \"2xl\"", fallback: "—", description: m.is_size_type_breakpoint() },
					{ name: "SizeClass", type: "{ new (): MediaQuery; readonly min: SizeBreakpoint | undefined; readonly max: SizeBreakpoint | undefined }", fallback: "—", description: m.is_size_type_class() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleHold from "./example-hold.svelte";
	import holdSource from "./example-hold.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport { useRamp } from "@xurxomf/xvelte/hooks/use-ramp";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="useRamp" description={m.use_ramp_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.use_ramp_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="hold">{m.use_ramp_hold()}</Typography.H3>
			<Typography.P>{m.use_ramp_hold_detail()}</Typography.P>
			<DocsExample source={holdSource} filename="example-hold.svelte">
				<ExampleHold />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="options">UseRampOptions</Typography.H3>
			<DocsPropsTable
				labelledBy="options"
				rows={[
					{ name: "increment", type: "() => void", fallback: "—", description: m.use_ramp_increment_arg() },
					{ name: "canRamp", type: "() => boolean", fallback: "—", description: m.use_ramp_can_ramp() },
					{ name: "maxFrequency", type: "number", fallback: "200", description: m.use_ramp_max_frequency() },
					{ name: "minFrequency", type: "number", fallback: "25", description: m.use_ramp_min_frequency() },
					{ name: "startDelay", type: "number", fallback: "100", description: m.use_ramp_start_delay() },
					{ name: "rampUpTime", type: "number", fallback: "2500", description: m.use_ramp_ramp_time() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="return-value">{m.use_ramp_return()}</Typography.H3>
			<Typography.P>{m.use_ramp_return_value_detail()}</Typography.P>
			<DocsPropsTable
				labelledBy="return-value"
				rows={[
					{ name: "start()", type: "() => void", fallback: "—", description: m.use_ramp_method_start() },
					{ name: "reset()", type: "() => void", fallback: "—", description: m.use_ramp_reset() },
					{ name: "active", type: "boolean", fallback: "false", description: m.use_ramp_active() },
					{ name: "ramping", type: "boolean", fallback: "false", description: m.use_ramp_ramping() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

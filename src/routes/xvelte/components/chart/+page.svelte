<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleLine from "./example-line.svelte";
	import lineSource from "./example-line.svelte?raw";
	import ExampleTheme from "./example-theme.svelte";
	import themeSource from "./example-theme.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Chart from "@xurxomf/xvelte/components/chart";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Chart" description={m.chart_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.chart_setup()}</Typography.P>
		<DocsCodeBlock source="bun add layerchart" language="bash" />
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="line">{m.chart_line()}</Typography.H3>
			<Typography.P>{m.chart_line_detail()}</Typography.P>
			<DocsExample source={lineSource} filename="example-line.svelte">
				<ExampleLine />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="theme">{m.chart_theme()}</Typography.H3>
			<Typography.P>{m.chart_theme_detail()}</Typography.P>
			<DocsExample source={themeSource} filename="example-theme.svelte">
				<ExampleTheme />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.chart_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="container">Container</Typography.H3>
			<DocsPropsTable
				labelledBy="container"
				native={divAttributes}
				rows={[
					{ name: "config", type: "ChartConfig", fallback: "—", description: m.chart_prop_config() },
					{ name: "id", type: "string", fallback: "—", description: m.chart_prop_id() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="chartconfig">ChartConfig</Typography.H3>
			<Typography.P>{m.chart_config_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="chartconfig"
				rows={[
					{ name: "label", type: "string", fallback: "undefined", description: m.chart_config_label() },
					{ name: "icon", type: "Component", fallback: "undefined", description: m.chart_config_icon() },
					{ name: "color", type: "string", fallback: "undefined", description: m.chart_config_color() },
					{ name: "theme", type: "{ light: string; dark: string }", fallback: "undefined", description: m.chart_config_theme() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="tooltip">Tooltip</Typography.H3>
			<Typography.P>{m.chart_tooltip_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="tooltip"
				native={divAttributes}
				rows={[
					{ name: "hideLabel", type: "boolean", fallback: "false", description: m.chart_tooltip_hide_label() },
					{ name: "label", type: "string", fallback: "undefined", description: m.chart_tooltip_label() },
					{ name: "labelKey", type: "string", fallback: "undefined", description: m.chart_tooltip_label_key() },
					{ name: "labelClassName", type: "string", fallback: "undefined", description: m.chart_tooltip_label_class() },
					{ name: "labelFormatter", type: 'TooltipProps["labelFormatter"]', fallback: "—", description: m.chart_tooltip_label_formatter() },
					{ name: "nameKey", type: "string", fallback: "undefined", description: m.chart_tooltip_name_key() },
					{ name: "indicator", type: '"dot" | "line" | "dashed"', fallback: '"dot"', description: m.chart_tooltip_indicator() },
					{ name: "hideIndicator", type: "boolean", fallback: "false", description: m.chart_tooltip_hide_indicator() },
					{ name: "color", type: "string", fallback: "—", description: m.chart_tooltip_color() },
					{ name: "formatter", type: 'TooltipProps["formatter"]', fallback: "undefined", description: m.chart_tooltip_formatter() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="style">Style</Typography.H3>
			<Typography.P>{m.chart_style_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="style"
				rows={[
					{ name: "id", type: "string", fallback: "—", description: m.chart_style_id() },
					{ name: "config", type: "ChartConfig", fallback: "—", description: m.chart_style_config() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="types">{m.docs_type_exports()}</Typography.H3>
			<Typography.P>{m.chart_types()}</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="helpers">{m.docs_api_helpers()}</Typography.H3>
			<Typography.P>{m.chart_helpers()}</Typography.P>
		</section>
	</section>
</DocsArticle>

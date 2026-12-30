<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleShort from "./example-short.svelte";
	import shortSource from "./example-short.svelte?raw";
	import ExampleDisabled from "./example-disabled.svelte";
	import disabledSource from "./example-disabled.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as DateStrip from "@xurxomf/xvelte/components/date-strip";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="Date Strip" description={m.date_strip_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.date_strip_setup()}</Typography.P>
		<DocsCodeBlock source="bun add @internationalized/date" language="bash" />
		<Typography.P>
			{m.date_strip_accessibility()}
			<Typography.Link href="./calendar">{m.date_strip_calendar_link()}</Typography.Link>
		</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="short">{m.date_strip_short()}</Typography.H3>
			<Typography.P>{m.date_strip_short_detail()}</Typography.P>
			<DocsExample source={shortSource} filename="example-short.svelte">
				<ExampleShort />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="disabled">{m.date_strip_disabled()}</Typography.H3>
			<Typography.P>{m.date_strip_disabled_detail()}</Typography.P>
			<DocsExample source={disabledSource} filename="example-disabled.svelte">
				<ExampleDisabled />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.date_strip_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "value", type: "DateValue", fallback: "undefined", description: m.date_strip_prop_value() },
					{ name: "locale", type: "string", fallback: "—", description: m.date_strip_prop_locale() },
					{ name: "daysToShow", type: "number", fallback: "5", description: m.date_strip_prop_days() },
					{ name: "isDateDisabled", type: "(date: DateValue) => boolean", fallback: "() => false", description: m.date_strip_prop_disabled() },
					{ name: "onDateChange", type: "(date: DateValue) => void", fallback: "undefined", description: m.date_strip_prop_change() },
					{ name: "children", type: "Snippet<[{ date: DateValue }]>", fallback: "—", description: m.date_strip_prop_children() },
					{ name: "class", type: "string", fallback: "undefined", description: m.date_strip_prop_root_class() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<DocsPropsTable
				labelledBy="item"
				rows={[
					{ name: "date", type: "DateValue", fallback: "—", description: m.date_strip_prop_date() },
					{ name: "class", type: "string", fallback: "undefined", description: m.date_strip_prop_item_class() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

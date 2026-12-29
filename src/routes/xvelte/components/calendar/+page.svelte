<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleDropdowns from "./example-dropdowns.svelte";
	import dropdownsSource from "./example-dropdowns.svelte?raw";
	import ExampleMultiple from "./example-multiple.svelte";
	import multipleSource from "./example-multiple.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Calendar from "@xurxomf/xvelte/components/calendar";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Calendar" description={m.calendar_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.calendar_setup()}</Typography.P>
		<DocsCodeBlock source="bun add @internationalized/date" language="bash" />
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="dropdowns">{m.calendar_dropdowns()}</Typography.H3>
			<Typography.P>{m.calendar_dropdowns_detail()}</Typography.P>
			<DocsExample source={dropdownsSource} filename="example-dropdowns.svelte">
				<ExampleDropdowns />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="multiple">{m.calendar_multiple()}</Typography.H3>
			<Typography.P>{m.calendar_multiple_detail()}</Typography.P>
			<DocsExample source={multipleSource} filename="example-multiple.svelte">
				<ExampleMultiple />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.calendar_api()}
			<Typography.Link href="https://bits-ui.com/docs/components/calendar#api-reference">{m.calendar_primitive_api()}</Typography.Link>
		</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "type", type: '"single" | "multiple"', fallback: "—", description: m.calendar_prop_type() },
					{ name: "value", type: "DateValue | DateValue[]", fallback: "undefined / []", description: m.calendar_prop_value() },
					{ name: "maxDays", type: "number", fallback: "undefined", description: m.calendar_prop_max_days() },
					{ name: "isDateUnavailable", type: "(date: DateValue) => boolean", fallback: "—", description: m.calendar_prop_unavailable() },
					{ name: "initialFocus", type: "boolean", fallback: "false", description: m.calendar_prop_initial_focus() },
					{ name: "placeholder", type: "DateValue", fallback: "—", description: m.calendar_prop_placeholder() },
					{ name: "locale", type: "string", fallback: "—", description: m.calendar_prop_locale() },
					{ name: "captionLayout", type: '"label" | "dropdown" | "dropdown-months" | "dropdown-years"', fallback: '"label"', description: m.calendar_prop_caption() },
					{ name: "buttonVariant", type: "Button.RootVariants", fallback: '"ghost"', description: m.calendar_prop_variant() },
					{ name: "months / years", type: "number[]", fallback: "—", description: m.calendar_prop_options() },
					{ name: "monthFormat", type: 'RootProps["monthFormat"]', fallback: '"long" / "short"', description: m.calendar_prop_month_format() },
					{ name: "yearFormat", type: 'RootProps["yearFormat"]', fallback: '"numeric"', description: m.calendar_prop_year_format() },
					{ name: "weekdayFormat", type: 'Intl.DateTimeFormatOptions["weekday"]', fallback: '"short"', description: m.calendar_prop_weekday_format() },
					{ name: "numberOfMonths", type: "number", fallback: "1", description: m.calendar_prop_months() },
					{ name: "pagedNavigation", type: "boolean", fallback: "false", description: m.calendar_prop_paged() },
					{ name: "fixedWeeks", type: "boolean", fallback: "false", description: m.calendar_prop_fixed_weeks() },
					{ name: "weekStartsOn", type: "0 | 1 | 2 | 3 | 4 | 5 | 6", fallback: "—", description: m.calendar_prop_week_start() },
					{ name: "minValue / maxValue", type: "DateValue", fallback: "undefined", description: m.calendar_prop_bounds() },
					{ name: "isDateDisabled", type: "(date: DateValue) => boolean", fallback: "—", description: m.calendar_prop_disabled_date() },
					{ name: "disableDaysOutsideMonth", type: "boolean", fallback: "false", description: m.calendar_prop_outside() },
					{ name: "preventDeselect", type: "boolean", fallback: "false", description: m.calendar_prop_deselect() },
					{ name: "disabled / readonly", type: "boolean", fallback: "false", description: m.calendar_prop_disabled_readonly() },
					{ name: "calendarLabel", type: "string", fallback: '"Event"', description: m.calendar_prop_label() },
					{ name: "onValueChange", type: 'RootProps["onValueChange"]', fallback: "undefined", description: m.calendar_prop_change() },
					{ name: "onPlaceholderChange", type: "(value: DateValue) => void", fallback: "undefined", description: m.calendar_prop_placeholder_change() },
					{ name: "day", type: 'RootProps["day"]', fallback: "undefined", description: m.calendar_prop_day() },
					{ name: "children", type: 'RootProps["children"]', fallback: "undefined", description: m.calendar_prop_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="navigation">{m.calendar_navigation()}</Typography.H3>
			<Typography.P>{m.calendar_parts_nav()}</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="grid">{m.calendar_grid()}</Typography.H3>
			<Typography.P>{m.calendar_parts_grid()}</Typography.P>
		</section>
	</section>
</DocsArticle>

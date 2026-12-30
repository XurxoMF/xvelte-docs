<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleCountries from "./example-countries.svelte";
	import countriesSource from "./example-countries.svelte?raw";
	import ExampleDetails from "./example-details.svelte";
	import detailsSource from "./example-details.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as InputPhone from "@xurxomf/xvelte/components/input-phone";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const inputAttributes = {
		element: "<input>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};

	const detailsApiSource = [
		"type InputPhoneDetails = {",
		"\traw: string;",
		"\te164: string | null;",
		"\tcountry: CountryCode | null;",
		"\tcallingCode: string | null;",
		"\tnationalNumber: string | null;",
		"\tformatNational: string | null;",
		"\tformatInternational: string | null;",
		"\turi: string | null;",
		"\tpossible: boolean;",
		"\tvalid: boolean;",
		"\terror: InputPhoneValidationError | null;",
		"};"
	].join("\n");
</script>

<DocsArticle title="Input Phone" description={m.input_phone_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.input_phone_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="countries">{m.input_phone_countries()}</Typography.H3>
			<Typography.P>{m.input_phone_countries_detail()}</Typography.P>
			<DocsExample source={countriesSource} filename="example-countries.svelte">
				<ExampleCountries />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="details">{m.input_phone_details()}</Typography.H3>
			<Typography.P>{m.input_phone_details_detail()}</Typography.P>
			<DocsExample source={detailsSource} filename="example-details.svelte">
				<ExampleDetails />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.input_phone_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: '""', description: m.input_phone_prop_value() },
					{ name: "valid", type: "boolean", fallback: "true", description: m.input_phone_prop_valid() },
					{ name: "country", type: "CountryCode | null", fallback: "defaultCountry", description: m.input_phone_prop_country() },
					{ name: "defaultCountry", type: "CountryCode | null", fallback: "null", description: m.input_phone_prop_default_country() },
					{ name: "details", type: "InputPhoneDetails | null", fallback: "null", description: m.input_phone_prop_details() },
					{ name: "allowedCountries", type: "CountryCode[]", fallback: "undefined", description: m.input_phone_prop_allowed() },
					{ name: "locale", type: "string", fallback: "—", description: m.input_phone_prop_locale() },
					{ name: "order", type: "(a: InputPhoneCountry, b: InputPhoneCountry) => number", fallback: "undefined", description: m.input_phone_prop_order() },
					{ name: "required", type: "boolean", fallback: "false", description: m.input_phone_prop_required() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.input_phone_prop_disabled() },
					{ name: "readonly", type: "boolean", fallback: "false", description: m.input_phone_prop_readonly() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="input">Input</Typography.H3>
			<Typography.P>{m.input_phone_input_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="input"
				native={inputAttributes}
				rows={[
					{ name: "ref", type: "HTMLInputElement | null", fallback: "null", description: m.docs_ref_input() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="country-selector">CountrySelector</Typography.H3>
			<Typography.P>{m.input_phone_selector_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="country-selector"
				native={buttonAttributes}
				rows={[
					{ name: "size", type: '"sm" | "default"', fallback: '"default"', description: m.input_phone_prop_selector_size() },
					{ name: "searchPlaceholder", type: "string", fallback: "—", description: m.input_phone_prop_search() },
					{ name: "emptyText", type: "string", fallback: "—", description: m.input_phone_prop_empty() },
					{ name: "contentClass", type: "string", fallback: "undefined", description: m.input_phone_prop_content_class() },
					{ name: "onchange", type: "(country: CountryCode) => void", fallback: "undefined", description: m.input_phone_prop_selector_change() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="details-api">InputPhoneDetails</Typography.H3>
			<Typography.P>{m.input_phone_details_note()}</Typography.P>
			<DocsCodeBlock source={detailsApiSource} language="typescript" />
		</section>

		<section class="space-y-3">
			<Typography.H3 id="country-types">CountryCode / InputPhoneCountry / InputPhoneValidationError</Typography.H3>
			<Typography.P>{m.input_phone_types_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>

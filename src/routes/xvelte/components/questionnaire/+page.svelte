<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleSteps from "./example-steps.svelte";
	import stepsSource from "./example-steps.svelte?raw";
	import ExampleMultiple from "./example-multiple.svelte";
	import multipleSource from "./example-multiple.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Questionnaire from "@xurxomf/xvelte/components/questionnaire";',
		'<\/script>'
	].join("\n");

	const formAttributes = {
		element: "<form>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#attributes"
	};

	const fieldsetAttributes = {
		element: "<fieldset>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset#attributes"
	};

	const legendAttributes = {
		element: "<legend>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/legend#attributes"
	};

	const pAttributes = {
		element: "<p>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p#attributes"
	};

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const labelAttributes = {
		element: "<label>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label#attributes"
	};

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};

	const inputAttributes = {
		element: "<input>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};
</script>

<DocsArticle title="Questionnaire" description={m.questionnaire_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.questionnaire_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="steps">{m.questionnaire_steps()}</Typography.H3>
			<Typography.P>{m.questionnaire_steps_detail()}</Typography.P>
			<DocsExample source={stepsSource} filename="example-steps.svelte">
				<ExampleSteps />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="multiple">{m.questionnaire_multiple()}</Typography.H3>
			<Typography.P>{m.questionnaire_multiple_detail()}</Typography.P>
			<DocsExample source={multipleSource} filename="example-multiple.svelte">
				<ExampleMultiple />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.questionnaire_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.questionnaire_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={formAttributes}
				rows={[
					{ name: "items", type: "readonly ItemDefinition[]", fallback: "undefined", description: m.questionnaire_prop_items() },
					{ name: "item", type: "string", fallback: "undefined", description: m.questionnaire_prop_item() },
					{ name: "defaultItem", type: "string", fallback: "—", description: m.questionnaire_prop_default_item() },
					{ name: "onItemChange", type: "(item: string) => void", fallback: "undefined", description: m.questionnaire_prop_item_change() },
					{ name: "shortcuts", type: "ShortcutMode", fallback: "undefined", description: m.questionnaire_prop_shortcuts() },
					{ name: "onSubmit", type: 'RootProps["onSubmit"]', fallback: "undefined", description: m.questionnaire_prop_submit() },
					{ name: "onReset", type: 'RootProps["onReset"]', fallback: "undefined", description: m.questionnaire_prop_reset() },
					{ name: "children", type: 'RootProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLFormElement | null", fallback: "null", description: m.questionnaire_ref_form() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="progress">Progress</Typography.H3>
			<Typography.P>{m.questionnaire_progress_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="progress"
				native={divAttributes}
				rows={[
					{ name: "children", type: 'ProgressProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ProgressProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.questionnaire_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item"
				native={fieldsetAttributes}
				rows={[
					{ name: "name", type: "string", fallback: "—", description: m.questionnaire_prop_name() },
					{ name: "required", type: "boolean", fallback: "false", description: m.questionnaire_prop_required() },
					{ name: "multiple", type: "boolean", fallback: "false", description: m.questionnaire_prop_multiple() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.questionnaire_prop_item_disabled() },
					{ name: "invalid", type: "boolean", fallback: "false", description: m.questionnaire_prop_invalid() },
					{ name: "onStatusChange", type: "(status: ItemStatus) => void", fallback: "undefined", description: m.questionnaire_prop_status() },
					{ name: "children", type: 'ItemProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ItemProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLFieldSetElement | null", fallback: "null", description: m.field_ref_set() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="title">Title</Typography.H3>
			<Typography.P>{m.questionnaire_title_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="title"
				native={legendAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'TitleProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.field_ref_legend() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="description-error">Description / Error</Typography.H3>
			<Typography.P>{m.questionnaire_description_error_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="description-error"
				native={pAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'DescriptionProps["child"] | ErrorProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.field_ref_paragraph() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="choices">Choices</Typography.H3>
			<DocsPropsTable
				labelledBy="choices"
				native={divAttributes}
				rows={[
					{ name: "children", type: 'ChoicesProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ChoicesProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="choice">Choice</Typography.H3>
			<Typography.P>{m.questionnaire_choice_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="choice"
				native={labelAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.questionnaire_prop_choice_value() },
					{ name: "checked", type: "boolean", fallback: "undefined", description: m.questionnaire_prop_checked() },
					{ name: "defaultChecked", type: "boolean", fallback: "false", description: m.questionnaire_prop_default_checked() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.questionnaire_prop_choice_disabled() },
					{ name: "onChange", type: "(event: Event) => void", fallback: "undefined", description: m.questionnaire_prop_choice_change() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ChoiceProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_label() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="choice-description">ChoiceDescription</Typography.H3>
			<Typography.P>{m.questionnaire_choice_description_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="choice-description"
				native={spanAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="input">Input</Typography.H3>
			<Typography.P>{m.questionnaire_input_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="input"
				native={inputAttributes}
				rows={[
					{ name: "type", type: "InputType", fallback: '"text"', description: m.questionnaire_prop_type() },
					{ name: "value", type: "string", fallback: "undefined", description: m.questionnaire_prop_input_value() },
					{ name: "defaultValue", type: "string", fallback: "undefined", description: m.questionnaire_prop_default_value() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.questionnaire_prop_input_disabled() },
					{ name: "onChange", type: "(event: Event) => void", fallback: "undefined", description: m.questionnaire_prop_input_change() },
					{ name: "child", type: 'InputProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLInputElement | null", fallback: "null", description: m.docs_ref_input() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="actions">Actions</Typography.H3>
			<Typography.P>{m.questionnaire_actions_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="actions"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="navigation">Previous / Skip / Next / Submit</Typography.H3>
			<Typography.P>{m.questionnaire_navigation_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="navigation"
				native={buttonAttributes}
				rows={[
					{ name: "variant", type: "Button.RootVariants", fallback: "—", description: m.questionnaire_prop_variant() },
					{ name: "size", type: "Button.RootSizes", fallback: '"default"', description: m.carousel_prop_button_size() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'NextProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="definitions">ItemDefinition / ChoiceDefinition</Typography.H3>
			<Typography.P>{m.questionnaire_definitions_note()}</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="helper-types">InputType / ItemStatus / ShortcutMode</Typography.H3>
			<Typography.P>{m.questionnaire_helper_types_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>

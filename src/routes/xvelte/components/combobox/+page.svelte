<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleMultiple from "./example-multiple.svelte";
	import multipleSource from "./example-multiple.svelte?raw";
	import ExampleLoading from "./example-loading.svelte";
	import loadingSource from "./example-loading.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Combobox from "@xurxomf/xvelte/components/combobox";',
		'<\/script>'
	].join("\n");

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const inputAttributes = {
		element: "<input>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes"
	};
</script>

<DocsArticle title="Combobox" description={m.combobox_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.combobox_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="multiple">{m.combobox_multiple()}</Typography.H3>
			<Typography.P>{m.combobox_multiple_detail()}</Typography.P>
			<DocsExample source={multipleSource} filename="example-multiple.svelte">
				<ExampleMultiple />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="loading">{m.combobox_loading()}</Typography.H3>
			<Typography.P>{m.combobox_loading_detail()}</Typography.P>
			<DocsExample source={loadingSource} filename="example-loading.svelte">
				<ExampleLoading />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.combobox_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "type", type: "ComboboxType", fallback: '"single"', description: m.combobox_prop_type() },
					{ name: "value", type: "ValueMap[T]", fallback: "undefined", description: m.combobox_prop_value() },
					{ name: "open", type: "boolean", fallback: "false", description: m.combobox_prop_open() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.combobox_prop_disabled() },
					{ name: "allowDeselect", type: "boolean", fallback: "true", description: m.combobox_prop_deselect() },
					{ name: "closeOnSelect", type: "boolean", fallback: "true / false", description: m.combobox_prop_close() },
					{ name: "onValueChange / onchange", type: "(value: ValueMap[T]) => void", fallback: "undefined", description: m.combobox_prop_on_value() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.combobox_prop_on_open() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_popover_open_complete() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_required_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "size", type: '"default" | "sm"', fallback: '"default"', description: m.combobox_prop_size() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_required_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.combobox_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "commandProps", type: 'ContentProps["commandProps"]', fallback: "undefined", description: m.combobox_prop_command() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_required_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="input">Input</Typography.H3>
			<Typography.P>{m.combobox_input_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="input"
				native={inputAttributes}
				rows={[
					{ name: "value", type: "string", fallback: '""', description: m.docs_search_query() },
					{ name: "ref", type: "HTMLInputElement | null", fallback: "null", description: m.docs_ref_input() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<DocsPropsTable
				labelledBy="item"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.combobox_prop_item_value() },
					{ name: "keywords", type: "string[]", fallback: "undefined", description: m.docs_search_keywords() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.docs_option_disabled() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.docs_filter_mount() },
					{ name: "onSelect", type: "() => void", fallback: "undefined", description: m.combobox_prop_select() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_required_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group">Group</Typography.H3>
			<DocsPropsTable
				labelledBy="group"
				native={divAttributes}
				rows={[
					{ name: "heading", type: "Snippet", fallback: "undefined", description: m.docs_result_heading() },
					{ name: "value", type: "string", fallback: "—", description: m.docs_result_group_value() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.docs_filter_mount() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="list-groupheading-empty-separator-loading">List / GroupHeading / Empty / Separator / Loading</Typography.H3>
			<Typography.P>{m.combobox_other_parts()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="getcomboboxcontext-setcomboboxcontext">getComboboxContext / setComboboxContext</Typography.H3>
			<Typography.P>{m.combobox_helpers()}</Typography.P>
		</section>
	</section>
</DocsArticle>

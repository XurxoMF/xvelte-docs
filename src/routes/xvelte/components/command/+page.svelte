<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleDialog from "./example-dialog.svelte";
	import dialogSource from "./example-dialog.svelte?raw";
	import ExampleLoading from "./example-loading.svelte";
	import loadingSource from "./example-loading.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Command from "@xurxomf/xvelte/components/command";',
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

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};

	const aAttributes = {
		element: "<a>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#attributes"
	};
</script>

<DocsArticle title="Command" description={m.command_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.command_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="dialog">{m.command_dialog()}</Typography.H3>
			<Typography.P>{m.command_dialog_detail()}</Typography.P>
			<DocsExample source={dialogSource} filename="example-dialog.svelte">
				<ExampleDialog />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="loading">{m.command_loading()}</Typography.H3>
			<Typography.P>{m.command_loading_detail()}</Typography.P>
			<DocsExample source={loadingSource} filename="example-loading.svelte">
				<ExampleLoading />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.command_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "api", type: "RootApi | null", fallback: "null", description: m.command_prop_api() },
					{ name: "value", type: "string", fallback: '""', description: m.command_prop_value() },
					{ name: "label", type: "string", fallback: '""', description: m.command_prop_label() },
					{ name: "shouldFilter", type: "boolean", fallback: "true", description: m.command_prop_should_filter() },
					{ name: "filter", type: 'RootProps["filter"]', fallback: "—", description: m.command_prop_filter() },
					{ name: "loop", type: "boolean", fallback: "false", description: m.command_prop_loop() },
					{ name: "vimBindings", type: "boolean", fallback: "true", description: m.command_prop_vim() },
					{ name: "disablePointerSelection", type: "boolean", fallback: "false", description: m.command_prop_pointer() },
					{ name: "disableInitialScroll", type: "boolean", fallback: "false", description: m.command_prop_scroll() },
					{ name: "columns", type: "number | null", fallback: "null", description: m.command_prop_columns() },
					{ name: "onValueChange", type: "(value: string) => void", fallback: "undefined", description: m.command_prop_onvalue() },
					{ name: "onStateChange", type: 'RootProps["onStateChange"]', fallback: "undefined", description: m.command_prop_onstate() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="dialog">Dialog</Typography.H3>
			<Typography.P>{m.command_api_dialog()}</Typography.P>
			<DocsPropsTable
				labelledBy="dialog"
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.combobox_prop_open() },
					{ name: "value", type: "string", fallback: '""', description: m.command_prop_value() },
					{ name: "title / description", type: "string", fallback: "—", description: m.command_prop_dialog_name() },
					{ name: "showCloseButton", type: "boolean", fallback: "false", description: m.command_prop_close_button() },
					{ name: "portalProps", type: 'DialogProps["portalProps"]', fallback: "undefined", description: m.command_prop_portal() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.command_prop_dialog_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="input">Input</Typography.H3>
			<DocsPropsTable
				labelledBy="input"
				native={inputAttributes}
				rows={[
					{ name: "value", type: "string", fallback: '""', description: m.docs_search_query() },
					{ name: "child", type: 'InputProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLInputElement | null", fallback: "null", description: m.docs_ref_input() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="list">List</Typography.H3>
			<Typography.P>{m.command_api_list()}</Typography.P>
			<DocsPropsTable
				labelledBy="list"
				native={divAttributes}
				rows={[
					{ name: "child", type: 'ListProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group-groupheading">Group / GroupHeading</Typography.H3>
			<Typography.P>{m.command_api_group()}</Typography.P>
			<DocsPropsTable
				labelledBy="group-groupheading"
				native={divAttributes}
				rows={[
					{ name: "heading", type: "Snippet", fallback: "undefined", description: m.docs_result_heading() },
					{ name: "value", type: "string", fallback: "—", description: m.docs_result_group_value() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.docs_filter_mount() },
					{ name: "inset", type: "boolean", fallback: "undefined", description: m.command_prop_heading_inset() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<DocsPropsTable
				labelledBy="item"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.command_prop_item_value() },
					{ name: "keywords", type: "string[]", fallback: "[]", description: m.docs_search_keywords() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.docs_option_disabled() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.docs_filter_mount() },
					{ name: "onSelect", type: "() => void", fallback: "undefined", description: m.command_prop_onselect() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ItemProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="linkitem">LinkItem</Typography.H3>
			<Typography.P>{m.command_api_link()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: aAttributes.element })}
				<Typography.Link href={aAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="empty-separator-loading">Empty / Separator / Loading</Typography.H3>
			<Typography.P>{m.command_api_states()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="shortcut">Shortcut</Typography.H3>
			<Typography.P>{m.command_api_shortcut()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: spanAttributes.element })}
				<Typography.Link href={spanAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="rootapi">RootApi</Typography.H3>
			<Typography.P>{m.command_api_methods()}</Typography.P>
		</section>
	</section>
</DocsArticle>

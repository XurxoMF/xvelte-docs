<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleOptions from "./example-options.svelte";
	import optionsSource from "./example-options.svelte?raw";
	import ExampleSubmenu from "./example-submenu.svelte";
	import submenuSource from "./example-submenu.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Menubar from "@xurxomf/xvelte/components/menubar";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};
</script>

<DocsArticle title="Menubar" description={m.menubar_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.menubar_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="options">{m.menubar_options()}</Typography.H3>
			<Typography.P>{m.menubar_options_detail()}</Typography.P>
			<DocsExample source={optionsSource} filename="example-options.svelte">
				<ExampleOptions />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="submenu">{m.menubar_submenu()}</Typography.H3>
			<Typography.P>{m.menubar_submenu_detail()}</Typography.P>
			<DocsExample source={submenuSource} filename="example-submenu.svelte">
				<ExampleSubmenu />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.menubar_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: '""', description: m.menubar_prop_value() },
					{ name: "onValueChange", type: "(value: string) => void", fallback: "undefined", description: m.menubar_prop_change() },
					{ name: "dir", type: '"ltr" | "rtl"', fallback: "—", description: m.dropdown_menu_prop_dir() },
					{ name: "loop", type: "boolean", fallback: "true", description: m.context_menu_prop_loop() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="menu">Menu</Typography.H3>
			<DocsPropsTable
				labelledBy="menu"
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.menubar_prop_menu_value() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.collapsible_prop_change() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "child", type: 'TriggerProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content / SubContent</Typography.H3>
			<Typography.P>{m.menubar_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "side", type: 'ContentProps["side"]', fallback: '"bottom" / —', description: m.menubar_prop_side() },
					{ name: "align", type: 'ContentProps["align"]', fallback: '"start" / "center"', description: m.dropdown_menu_prop_align() },
					{ name: "sideOffset", type: "number", fallback: "4 / 0", description: m.dropdown_menu_prop_offset() },
					{ name: "alignOffset", type: "number", fallback: "0", description: m.hover_card_prop_align_offset() },
					{ name: "loop", type: "boolean", fallback: "true", description: m.context_menu_prop_loop() },
					{ name: "portalProps", type: 'ContentProps["portalProps"]', fallback: "undefined", description: m.context_menu_prop_portal() },
					{ name: "children", type: 'ContentProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ContentProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
			<Typography.P>
				{m.menubar_bits_options()}
				<Typography.Link href="https://bits-ui.com/docs/components/menubar#api-reference">Bits UI Menubar</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item-subtrigger">Item / SubTrigger</Typography.H3>
			<Typography.P>{m.context_menu_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item-subtrigger"
				native={divAttributes}
				rows={[
					{ name: "variant", type: '"default" | "danger"', fallback: '"default"', description: m.context_menu_prop_variant() },
					{ name: "inset", type: "boolean", fallback: "undefined", description: m.context_menu_prop_inset() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.docs_option_disabled() },
					{ name: "textValue", type: "string", fallback: "undefined", description: m.context_menu_prop_text() },
					{ name: "onSelect", type: "(event: Event) => void", fallback: "undefined", description: m.context_menu_prop_select() },
					{ name: "closeOnSelect", type: "boolean", fallback: "true", description: m.context_menu_prop_close() },
					{ name: "openDelay", type: "number", fallback: "0", description: m.context_menu_prop_delay() },
					{ name: "child", type: 'ItemProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="sub">Sub</Typography.H3>
			<DocsPropsTable
				labelledBy="sub"
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.combobox_prop_open() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.collapsible_prop_change() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_popover_open_complete() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="selection-groups">CheckboxGroup / RadioGroup</Typography.H3>
			<DocsPropsTable
				labelledBy="selection-groups"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string[] | string", fallback: '[] / ""', description: m.context_menu_prop_group_value() },
					{ name: "onValueChange", type: 'CheckboxGroupProps["onValueChange"] | RadioGroupProps["onValueChange"]', fallback: "undefined", description: m.context_menu_prop_group_change() },
					{ name: "child", type: 'CheckboxGroupProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="selection-items">CheckboxItem / RadioItem</Typography.H3>
			<Typography.P>{m.menubar_choices_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="selection-items"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.context_menu_prop_choice_value() },
					{ name: "checked", type: "boolean", fallback: "false", description: m.context_menu_prop_checked() },
					{ name: "indeterminate", type: "boolean", fallback: "false", description: m.context_menu_prop_indeterminate() },
					{ name: "onCheckedChange", type: "(checked: boolean) => void", fallback: "undefined", description: m.checkbox_prop_on_checked() },
					{ name: "onIndeterminateChange", type: "(indeterminate: boolean) => void", fallback: "undefined", description: m.checkbox_prop_on_mixed() },
					{ name: "inset", type: "boolean", fallback: "undefined", description: m.context_menu_prop_inset() },
					{ name: "closeOnSelect", type: "boolean", fallback: "true", description: m.context_menu_prop_choice_close() },
					{ name: "children", type: 'Snippet | RadioItemProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="groups">Group / GroupHeading / Label / Separator</Typography.H3>
			<Typography.P>{m.menubar_groups_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="groups"
				native={divAttributes}
				rows={[
					{ name: "inset", type: "boolean", fallback: "undefined", description: m.menubar_prop_heading_inset() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="shortcut">Shortcut</Typography.H3>
			<Typography.P>{m.context_menu_shortcut_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="shortcut"
				native={spanAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal">Portal</Typography.H3>
			<Typography.P>{m.context_menu_portal_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="portal"
				rows={[
					{ name: "to", type: "Element | string", fallback: "document.body", description: m.context_menu_prop_target() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.context_menu_prop_portal_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

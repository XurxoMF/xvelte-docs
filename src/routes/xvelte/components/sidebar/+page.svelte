<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleMenu from "./example-menu.svelte";
	import menuSource from "./example-menu.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Sidebar from "@xurxomf/xvelte/components/sidebar";',
		'<\/script>'
	].join("\n");

	const constantsSource = [
		'export const SIDEBAR_COOKIE_NAME = "sidebar_state";',
		'export const SIDEBAR_COOKIE_MAX_AGE = 604800;',
		'export const SIDEBAR_KEYBOARD_SHORTCUT = "b";',
		'export const SIDEBAR_WIDTH = "16rem";',
		'export const SIDEBAR_WIDTH_ICON = "3rem";',
		'export const SIDEBAR_WIDTH_MOBILE = "18rem";'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const mainAttributes = {
		element: "<main>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/main#attributes"
	};

	const ulAttributes = {
		element: "<ul>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul#attributes"
	};

	const liAttributes = {
		element: "<li>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};

	const aAttributes = {
		element: "<a>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#attributes"
	};

	const inputAttributes = {
		element: "<input>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes"
	};
</script>

<DocsArticle title="Sidebar" description={m.sidebar_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.sidebar_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="menu">{m.sidebar_menu()}</Typography.H3>
			<Typography.P>{m.sidebar_menu_detail()}</Typography.P>
			<DocsExample source={menuSource} filename="example-menu.svelte">
				<ExampleMenu />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="provider">Provider</Typography.H3>
			<Typography.P>{m.sidebar_provider_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="provider"
				native={divAttributes}
				rows={[
					{ name: "open", type: "boolean", fallback: "true", description: m.sidebar_prop_open() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.sidebar_prop_change() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.sidebar_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "side", type: '"left" | "right"', fallback: '"left"', description: m.sidebar_prop_side() },
					{ name: "variant", type: '"sidebar" | "floating" | "inset"', fallback: '"sidebar"', description: m.sidebar_prop_variant() },
					{ name: "collapsible", type: '"offcanvas" | "icon" | "none"', fallback: '"offcanvas"', description: m.sidebar_prop_collapsible() },
					{ name: "position", type: '"container" | "viewport"', fallback: '"container"', description: m.sidebar_prop_position() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="layout">Header / Content / Footer / Group / GroupContent / MenuBadge</Typography.H3>
			<Typography.P>{m.sidebar_layout_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="layout"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group-label">GroupLabel</Typography.H3>
			<Typography.P>{m.sidebar_group_label_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="group-label"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="inset">Inset</Typography.H3>
			<Typography.P>{m.sidebar_inset_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="inset"
				native={mainAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.sidebar_ref_inset() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="menu-lists">Menu / MenuSub</Typography.H3>
			<Typography.P>{m.sidebar_menu_lists_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="menu-lists"
				native={ulAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLUListElement | null", fallback: "null", description: m.sidebar_ref_list() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="menu-items">MenuItem / MenuSubItem</Typography.H3>
			<Typography.P>{m.sidebar_menu_items_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="menu-items"
				native={liAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLLIElement | null", fallback: "null", description: m.sidebar_ref_item() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="menu-button">MenuButton</Typography.H3>
			<Typography.P>{m.sidebar_menu_button_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="menu-button"
				native={buttonAttributes}
				rows={[
					{ name: "isActive", type: "boolean", fallback: "false", description: m.sidebar_prop_active() },
					{ name: "variant", type: '"default" | "outline"', fallback: '"default"', description: m.sidebar_prop_menu_variant() },
					{ name: "size", type: '"sm" | "default" | "lg"', fallback: '"default"', description: m.sidebar_prop_size() },
					{ name: "tooltipContent", type: "Snippet | string", fallback: "undefined", description: m.sidebar_prop_tooltip() },
					{ name: "tooltipContentProps", type: 'MenuButtonProps["tooltipContentProps"]', fallback: "undefined", description: m.sidebar_prop_tooltip_props() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLButtonElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="menu-sub-button">MenuSubButton</Typography.H3>
			<Typography.P>{m.sidebar_sub_button_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="menu-sub-button"
				native={aAttributes}
				rows={[
					{ name: "isActive", type: "boolean", fallback: "false", description: m.sidebar_prop_active() },
					{ name: "size", type: '"sm" | "md"', fallback: '"md"', description: m.sidebar_prop_size() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.sidebar_ref_anchor() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group-action">GroupAction</Typography.H3>
			<Typography.P>{m.sidebar_group_action_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="group-action"
				native={buttonAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="menu-action">MenuAction</Typography.H3>
			<Typography.P>{m.sidebar_menu_action_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="menu-action"
				native={buttonAttributes}
				rows={[
					{ name: "showOnHover", type: "boolean", fallback: "false", description: m.sidebar_prop_hover() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="input">Input</Typography.H3>
			<Typography.P>{m.sidebar_input_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="input"
				native={inputAttributes}
				rows={[
					{ name: "value", type: 'InputProps["value"]', fallback: '""', description: m.sidebar_prop_input_value() },
					{ name: "ref", type: "HTMLInputElement | null", fallback: "null", description: m.docs_ref_input() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="separator">Separator</Typography.H3>
			<Typography.P>{m.sidebar_separator_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="separator"
				native={divAttributes}
				rows={[
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.separator_prop_orientation() },
					{ name: "decorative", type: "boolean", fallback: "false", description: m.separator_prop_decorative() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<Typography.P>{m.sidebar_trigger_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "onclick", type: "(event: MouseEvent) => void", fallback: "undefined", description: m.sidebar_prop_click() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="rail">Rail</Typography.H3>
			<Typography.P>{m.sidebar_rail_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="rail"
				native={buttonAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLButtonElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="context">getSidebarContext / setSidebarContext</Typography.H3>
			<Typography.P>{m.sidebar_context_note()}</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="state">SidebarState</Typography.H3>
			<Typography.P>{m.sidebar_state_note()}</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="constants">SIDEBAR_*</Typography.H3>
			<Typography.P>{m.sidebar_constants_note()}</Typography.P>
			<DocsCodeBlock source={constantsSource} language="typescript" />
		</section>
	</section>
</DocsArticle>

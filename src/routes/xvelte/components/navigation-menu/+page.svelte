<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleActive from "./example-active.svelte";
	import activeSource from "./example-active.svelte?raw";
	import ExampleViewport from "./example-viewport.svelte";
	import viewportSource from "./example-viewport.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as NavigationMenu from "@xurxomf/xvelte/components/navigation-menu";',
		'<\/script>'
	].join("\n");

	const navAttributes = {
		element: "<nav>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav#attributes"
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

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const aAttributes = {
		element: "<a>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#attributes"
	};
</script>

<DocsArticle title="Navigation Menu" description={m.navigation_menu_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte" allowOverflow>
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.navigation_menu_setup()}</Typography.P>
		<Typography.P>{m.navigation_menu_viewport_child_required()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="active">{m.navigation_menu_active()}</Typography.H3>
			<Typography.P>{m.navigation_menu_active_detail()}</Typography.P>
			<DocsExample source={activeSource} filename="example-active.svelte">
				<ExampleActive />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="viewport">{m.navigation_menu_viewport()}</Typography.H3>
			<Typography.P>{m.navigation_menu_viewport_detail()}</Typography.P>
			<DocsExample source={viewportSource} filename="example-viewport.svelte" allowOverflow>
				<ExampleViewport />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.navigation_menu_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.navigation_menu_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={navAttributes}
				rows={[
					{ name: "viewport", type: "boolean", fallback: "true", description: m.navigation_menu_prop_viewport() },
					{ name: "value", type: "string", fallback: '""', description: m.navigation_menu_prop_value() },
					{ name: "onValueChange", type: "(value: string) => void", fallback: "undefined", description: m.navigation_menu_prop_change() },
					{ name: "delayDuration", type: "number", fallback: "200", description: m.navigation_menu_prop_delay() },
					{ name: "skipDelayDuration", type: "number", fallback: "300", description: m.navigation_menu_prop_skip() },
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.navigation_menu_prop_orientation() },
					{ name: "dir", type: '"ltr" | "rtl"', fallback: "—", description: m.dropdown_menu_prop_dir() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.navigation_menu_prop_nav_ref() },
				]}
			/>
			<Typography.P>
				{m.navigation_menu_bits_options()}
				<Typography.Link href="https://bits-ui.com/docs/components/navigation-menu#api-reference">Bits UI Navigation Menu</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="list">List</Typography.H3>
			<DocsPropsTable
				labelledBy="list"
				native={ulAttributes}
				rows={[
					{ name: "children", type: 'ListProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ListProps["child"]', fallback: "undefined", description: m.navigation_menu_prop_list_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.navigation_menu_prop_list_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<DocsPropsTable
				labelledBy="item"
				native={liAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.navigation_menu_prop_item_value() },
					{ name: "openOnHover", type: "boolean", fallback: "true", description: m.navigation_menu_prop_hover() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ItemProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.footnote_ref_item() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<Typography.P>{m.navigation_menu_trigger_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'TriggerProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.navigation_menu_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.alert_dialog_prop_force_mount() },
					{ name: "escapeKeydownBehavior", type: 'ContentProps["escapeKeydownBehavior"]', fallback: '"close"', description: m.dialog_prop_escape() },
					{ name: "interactOutsideBehavior", type: 'ContentProps["interactOutsideBehavior"]', fallback: '"close"', description: m.dialog_prop_outside() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ContentProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="link">Link</Typography.H3>
			<DocsPropsTable
				labelledBy="link"
				native={aAttributes}
				rows={[
					{ name: "active", type: "boolean", fallback: "false", description: m.navigation_menu_prop_active() },
					{ name: "onSelect", type: "(event: Event) => void", fallback: "undefined", description: m.navigation_menu_prop_select() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'LinkProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.footnote_ref_anchor() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="floating-parts">Viewport / Indicator</Typography.H3>
			<Typography.P>{m.navigation_menu_floating_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="floating-parts"
				native={divAttributes}
				rows={[
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.alert_dialog_prop_force_mount() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.navigation_menu_prop_viewport_children() },
					{ name: "child", type: 'ViewportProps["child"] | IndicatorProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

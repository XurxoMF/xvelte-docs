<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleHistory from "./example-history.svelte";
	import historySource from "./example-history.svelte?raw";
	import ExampleAnchor from "./example-anchor.svelte";
	import anchorSource from "./example-anchor.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as MessageScroller from "@xurxomf/xvelte/components/message-scroller";',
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

	const hooksSource = [
		'<script lang="ts">',
		'\timport * as MessageScroller from "@xurxomf/xvelte/components/message-scroller";',
		'',
		'\tconst { scrollToMessage, scrollToStart, scrollToEnd } = MessageScroller.useMessageScroller();',
		'\tconst scrollable = MessageScroller.useMessageScrollerScrollable();',
		'\tconst visibility = MessageScroller.useMessageScrollerVisibility();',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="Message Scroller" description={m.message_scroller_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.message_scroller_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="history">{m.message_scroller_history()}</Typography.H3>
			<Typography.P>{m.message_scroller_history_detail()}</Typography.P>
			<DocsExample source={historySource} filename="example-history.svelte">
				<ExampleHistory />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="anchor">{m.message_scroller_anchor()}</Typography.H3>
			<Typography.P>{m.message_scroller_anchor_detail()}</Typography.P>
			<DocsExample source={anchorSource} filename="example-anchor.svelte">
				<ExampleAnchor />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.message_scroller_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="provider">Provider</Typography.H3>
			<DocsPropsTable
				labelledBy="provider"
				rows={[
					{ name: "autoScroll", type: "boolean", fallback: "false", description: m.message_scroller_prop_auto() },
					{ name: "defaultScrollPosition", type: "DefaultScrollPosition", fallback: '"end"', description: m.message_scroller_prop_position() },
					{ name: "scrollEdgeThreshold", type: "number", fallback: "8", description: m.message_scroller_prop_threshold() },
					{ name: "scrollPreviousItemPeek", type: "number", fallback: "64", description: m.message_scroller_prop_peek() },
					{ name: "scrollMargin", type: "number", fallback: "0", description: m.message_scroller_prop_margin() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="viewport">Viewport</Typography.H3>
			<Typography.P>{m.message_scroller_viewport_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="viewport"
				native={divAttributes}
				rows={[
					{ name: "preserveScrollOnPrepend", type: "boolean", fallback: "true", description: m.message_scroller_prop_preserve() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ViewportProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.message_scroller_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "spacerClassName", type: "string", fallback: "undefined", description: m.message_scroller_prop_spacer() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ContentProps["child"]', fallback: "undefined", description: m.docs_child() },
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
					{ name: "messageId", type: "string", fallback: "undefined", description: m.message_scroller_prop_id() },
					{ name: "scrollAnchor", type: "boolean", fallback: "false", description: m.message_scroller_prop_anchor() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ItemProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="button">Button</Typography.H3>
			<Typography.P>{m.message_scroller_button_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="button"
				native={buttonAttributes}
				rows={[
					{ name: "direction", type: '"start" | "end"', fallback: '"end"', description: m.message_scroller_prop_direction() },
					{ name: "behavior", type: "ScrollBehavior", fallback: '"smooth"', description: m.message_scroller_prop_behavior() },
					{ name: "variant", type: "Button.RootVariants", fallback: '"secondary"', description: m.carousel_prop_button_variant() },
					{ name: "size", type: "Button.RootSizes", fallback: '"icon-sm"', description: m.carousel_prop_button_size() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.message_scroller_prop_button_children() },
					{ name: "child", type: 'ButtonProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLButtonElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="hooks">{m.message_scroller_hooks()}</Typography.H3>
			<Typography.P>{m.message_scroller_hooks_note()}</Typography.P>
			<DocsCodeBlock source={hooksSource} language="svelte" />
			<Typography.P>{m.message_scroller_hook_commands()}</Typography.P>
			<Typography.P>{m.message_scroller_hook_state()}</Typography.P>
			<Typography.P>{m.message_scroller_hook_options()}</Typography.P>
		</section>
	</section>
</DocsArticle>

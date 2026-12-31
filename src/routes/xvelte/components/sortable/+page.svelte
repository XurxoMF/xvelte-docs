<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Sortable from "@xurxomf/xvelte/components/sortable";',
		'<\/script>'
	].join("\n");

	const commitSource = [
		'<Sortable.Root bind:order onDragEnd={(item, finalOrder) => console.log(item, finalOrder)}>',
		'	{#each ordered as task (task.id)}',
		'		<Sortable.Item id={task.id}>',
		'			{task.label}',
		'			<Sortable.DragHandle />',
		'		</Sortable.Item>',
		'	{/each}',
		'</Sortable.Root>'
	].join("\n");

	const lockedSource = commitSource.replace(
		' onDragEnd={(item, finalOrder) => console.log(item, finalOrder)}',
		' disabled'
	);

	const orderItemsSource = [
		'function orderItems<Item>(',
		'	items: readonly Item[],',
		'	order: readonly SortableItemId[],',
		'	getId: (item: Item) => SortableItemId',
		'): Item[]'
	].join("\n");

	const typesSource = [
		'type SortableItemId = string | number;',
		'type SortableOrder = SortableItemId[];',
		'type SortableItemState = { id: SortableItemId; index: number };'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};
</script>

<DocsArticle title="Sortable" description={m.sortable_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.sortable_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="commit">{m.sortable_commit()}</Typography.H3>
			<Typography.P>{m.sortable_commit_detail()}</Typography.P>
			<DocsCodeBlock source={commitSource} language="svelte" />
		</section>

		<section class="space-y-3">
			<Typography.H3 id="locked">{m.sortable_locked()}</Typography.H3>
			<Typography.P>{m.sortable_locked_detail()}</Typography.P>
			<DocsCodeBlock source={lockedSource} language="svelte" />
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.sortable_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "order", type: "SortableOrder", fallback: "[]", description: m.sortable_prop_order() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.sortable_prop_disabled() },
					{ name: "flipDuration", type: "number", fallback: "150", description: m.sortable_prop_flip() },
					{ name: "onDragStart", type: "(item: SortableItemState, order: SortableItemState[]) => void", fallback: "undefined", description: m.sortable_prop_start() },
					{ name: "onDragging", type: "(item: SortableItemState, order: SortableItemState[]) => void", fallback: "undefined", description: m.sortable_prop_dragging() },
					{ name: "onDragEnd", type: "(item: SortableItemState, order: SortableItemState[]) => void", fallback: "undefined", description: m.sortable_prop_end() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.sortable_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item"
				native={divAttributes}
				rows={[
					{ name: "id", type: "SortableItemId", fallback: "—", description: m.sortable_prop_id() },
					{ name: "onDragStart", type: "(item: SortableItemState) => void", fallback: "undefined", description: m.sortable_prop_start() },
					{ name: "onDragging", type: "(item: SortableItemState) => void", fallback: "undefined", description: m.sortable_prop_dragging() },
					{ name: "onDragEnd", type: "(item: SortableItemState) => void", fallback: "undefined", description: m.sortable_prop_end() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="drag-handle">DragHandle</Typography.H3>
			<Typography.P>{m.sortable_handle_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="drag-handle"
				native={buttonAttributes}
				rows={[
					{ name: "aria-label", type: "string", fallback: "—", description: m.sortable_prop_label() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.sortable_prop_icon() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="order-items">orderItems</Typography.H3>
			<Typography.P>{m.sortable_order_items_note()}</Typography.P>
			<DocsCodeBlock source={orderItemsSource} language="typescript" />
		</section>

		<section class="space-y-3">
			<Typography.H3 id="types">SortableItemId / SortableOrder / SortableItemState</Typography.H3>
			<Typography.P>{m.sortable_types_note()}</Typography.P>
			<DocsCodeBlock source={typesSource} language="typescript" />
		</section>
	</section>
</DocsArticle>

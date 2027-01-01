<script lang="ts">
	import * as WidgetGrid from "@xurxomf/xvelte/components/widget-grid";
	import * as Card from "@xurxomf/xvelte/components/card";
	import { m } from "#lib/paraglide/messages.js";
</script>

<WidgetGrid.Root columns={{ xs: 2, sm: 4 }} gap={4}>
	<WidgetGrid.Item id="summary" width={2} height={1} static class="h-full">
		{#snippet child({ props })}
			<Card.Root {...props}>
				<Card.Header><Card.Title>{m.widget_grid_summary()}</Card.Title></Card.Header>
			</Card.Root>
		{/snippet}
	</WidgetGrid.Item>
	<WidgetGrid.Item id="tasks" width={2} height={2} minHeight={2} maxHeight={3} class="h-full">
		<Card.Root class="h-full">
			<Card.Header><Card.Title>{m.widget_grid_tasks()}</Card.Title></Card.Header>
			<Card.Content>{m.widget_grid_tasks_detail()}</Card.Content>
			<WidgetGrid.ResizeHandle aria-label={m.widget_grid_resize_tasks()} />
		</Card.Root>
	</WidgetGrid.Item>
</WidgetGrid.Root>

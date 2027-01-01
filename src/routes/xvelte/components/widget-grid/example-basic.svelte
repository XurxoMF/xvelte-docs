<script lang="ts">
	import * as WidgetGrid from "@xurxomf/xvelte/components/widget-grid";
	import * as Card from "@xurxomf/xvelte/components/card";
	import { m } from "#lib/paraglide/messages.js";
</script>

<WidgetGrid.Root columns={4} gap={4}>
	<WidgetGrid.Item id="activity" x={0} y={0} width={2} height={2} class="h-full">
		<Card.Root class="h-full">
			<Card.Header>
				<Card.Title>{m.widget_grid_activity()}</Card.Title>
			</Card.Header>
			<Card.Content>{m.widget_grid_activity_detail()}</Card.Content>
			<WidgetGrid.DragHandle class="absolute top-2 right-2" aria-label={m.widget_grid_move_activity()} />
			<WidgetGrid.ResizeHandle aria-label={m.widget_grid_resize_activity()} />
		</Card.Root>
	</WidgetGrid.Item>
</WidgetGrid.Root>

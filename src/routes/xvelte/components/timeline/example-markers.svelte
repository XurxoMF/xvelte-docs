<script lang="ts">
	import * as Timeline from "@xurxomf/xvelte/components/timeline";
	import * as StatusDot from "@xurxomf/xvelte/components/status-dot";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Timeline.Root role="list" aria-label={m.timeline_delivery_progress()}>
	<Timeline.Item role="listitem">
		<Timeline.Separator aria-hidden="true">
			<StatusDot.Root variant="success" size="sm" />
		</Timeline.Separator>
		<Timeline.Content>
			<Timeline.Title>{m.timeline_order_packed()}</Timeline.Title>
			<Timeline.Description>{m.timeline_order_packed_detail()}</Timeline.Description>
		</Timeline.Content>
	</Timeline.Item>
	<Timeline.Item role="listitem" aria-current="step">
		<Timeline.Separator aria-hidden="true">
			<StatusDot.Root variant="info" size="sm" />
		</Timeline.Separator>
		<Timeline.Content>
			<Timeline.Title>{m.timeline_in_transit()}</Timeline.Title>
			<Timeline.Description>{m.timeline_in_transit_detail()}</Timeline.Description>
		</Timeline.Content>
	</Timeline.Item>
</Timeline.Root>

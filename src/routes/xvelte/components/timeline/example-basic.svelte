<script lang="ts">
	import * as Timeline from "@xurxomf/xvelte/components/timeline";
	import { m } from "#lib/paraglide/messages.js";

	const events = [
		{ date: m.timeline_monday(), title: m.timeline_order_received(), description: m.timeline_order_received_detail() },
		{ date: m.timeline_tuesday(), title: m.timeline_order_shipped(), description: m.timeline_order_shipped_detail() },
	];
</script>

<Timeline.Root role="list" aria-label={m.timeline_order_history()}>
	{#each events as event (event.title)}
		<Timeline.Item role="listitem">
			<Timeline.Separator aria-hidden="true" />
			<Timeline.Content>
				<Timeline.Date>{event.date}</Timeline.Date>
				<Timeline.Title>{event.title}</Timeline.Title>
				<Timeline.Description>{event.description}</Timeline.Description>
			</Timeline.Content>
		</Timeline.Item>
	{/each}
</Timeline.Root>

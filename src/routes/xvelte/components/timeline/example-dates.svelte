<script lang="ts">
	import * as Timeline from "@xurxomf/xvelte/components/timeline";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Timeline.Root role="list" aria-label={m.timeline_release_history()}>
	<Timeline.Item role="listitem">
		<Timeline.Separator aria-hidden="true" />
		<Timeline.Content>
			<Timeline.Date><time datetime="2026-09-12">{m.timeline_release_date()}</time></Timeline.Date>
			<Timeline.Title>{m.timeline_release_announcement()}</Timeline.Title>
		</Timeline.Content>
	</Timeline.Item>
</Timeline.Root>

<script lang="ts">
	import * as Bubble from "@xurxomf/xvelte/components/bubble";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Bubble.Group>
	<Bubble.Root align="end">
		<Bubble.Content>{m.bubble_preview_ready()}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root align="end" variant="tinted">
		<Bubble.Content>{m.bubble_feedback()}</Bubble.Content>
	</Bubble.Root>
</Bubble.Group>

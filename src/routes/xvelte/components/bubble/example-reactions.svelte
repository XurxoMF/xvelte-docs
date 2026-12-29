<script lang="ts">
	import * as Bubble from "@xurxomf/xvelte/components/bubble";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Bubble.Root variant="muted" class="mb-5">
	<Bubble.Content>{m.bubble_preview_ready()}</Bubble.Content>
	<Bubble.Reactions role="img" aria-label={m.bubble_reactions_label()}>
		<span aria-hidden="true">👍 2</span>
	</Bubble.Reactions>
</Bubble.Root>

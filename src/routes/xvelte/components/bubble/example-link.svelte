<script lang="ts">
	import * as Bubble from "@xurxomf/xvelte/components/bubble";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Bubble.Root variant="outline">
	<Bubble.Content>
		{#snippet child({ props })}
			<a {...props} href="#api">{m.docs_api_reference()}</a>
		{/snippet}
	</Bubble.Content>
</Bubble.Root>

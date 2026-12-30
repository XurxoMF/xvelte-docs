<script lang="ts">
	import * as HoverCard from "@xurxomf/xvelte/components/hover-card";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<HoverCard.Root openDelay={200}>
	<HoverCard.Trigger>
		{#snippet child({ props })}
			<Typography.Link {...props} href="https://svelte.dev/" role="link">Svelte</Typography.Link>
		{/snippet}
	</HoverCard.Trigger>
	<HoverCard.Content side="bottom" align="start" sideOffset={8}>
		<Typography.P>{m.hover_card_svelte_preview()}</Typography.P>
	</HoverCard.Content>
</HoverCard.Root>

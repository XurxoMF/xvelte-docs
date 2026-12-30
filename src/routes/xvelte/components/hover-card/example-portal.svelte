<script lang="ts">
	import * as HoverCard from "@xurxomf/xvelte/components/hover-card";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let layer = $state<HTMLDivElement>();
</script>

<div bind:this={layer}></div>

<HoverCard.Root>
	<HoverCard.Trigger>
		{#snippet child({ props })}
			<Typography.Link {...props} href="https://svelte.dev/docs/kit" role="link">SvelteKit</Typography.Link>
		{/snippet}
	</HoverCard.Trigger>
	<HoverCard.Portal to={layer}>
		<HoverCard.Content portalProps={{ disabled: true }}>
			<Typography.P>{m.hover_card_kit_preview()}</Typography.P>
		</HoverCard.Content>
	</HoverCard.Portal>
</HoverCard.Root>

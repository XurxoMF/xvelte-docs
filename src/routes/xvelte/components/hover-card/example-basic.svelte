<script lang="ts">
	import * as HoverCard from "@xurxomf/xvelte/components/hover-card";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<HoverCard.Root>
	<HoverCard.Trigger>
		{#snippet child({ props })}
			<Typography.Link {...props} href="https://xvelte.xurxomf.com" role="link">Xvelte</Typography.Link>
		{/snippet}
	</HoverCard.Trigger>
	<HoverCard.Content>
		<Typography.P>{m.hover_card_xvelte_preview()}</Typography.P>
	</HoverCard.Content>
</HoverCard.Root>

<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Popover from "@xurxomf/xvelte/components/popover";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let layer = $state<HTMLDivElement>();
</script>

<div bind:this={layer}></div>

<Popover.Root>
	<Popover.Trigger>
		{#snippet child({ props })}
			<Button.Root variant="outline" {...props}>{m.popover_shipping_trigger()}</Button.Root>
		{/snippet}
	</Popover.Trigger>
	<Popover.Portal to={layer}>
		<Popover.Content portalProps={{ disabled: true }} aria-label={m.popover_shipping_trigger()}>
			<Typography.P>{m.popover_shipping_detail()}</Typography.P>
		</Popover.Content>
	</Popover.Portal>
</Popover.Root>

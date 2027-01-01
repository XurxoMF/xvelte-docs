<script lang="ts">
	import * as Tooltip from "@xurxomf/xvelte/components/tooltip";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div {id}></div>

<Tooltip.Provider>
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button.Root variant="outline" {...props}>{m.tooltip_refresh()}</Button.Root>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Portal to={"#" + id}>
			<Tooltip.Content side="bottom" portalProps={{ disabled: true }}>
				{m.tooltip_refresh_detail()}
			</Tooltip.Content>
		</Tooltip.Portal>
	</Tooltip.Root>
</Tooltip.Provider>

<script lang="ts">
	import * as Tooltip from "@xurxomf/xvelte/components/tooltip";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Tooltip.Provider delayDuration={300}>
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button.Root variant="outline" {...props}>{m.tooltip_units()}</Button.Root>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>{m.tooltip_units_detail()}</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>

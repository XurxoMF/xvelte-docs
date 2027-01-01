<script lang="ts">
	import * as Tooltip from "@xurxomf/xvelte/components/tooltip";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Kbd from "@xurxomf/xvelte/components/kbd";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Tooltip.Provider>
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button.Root variant="outline" {...props}>{m.tooltip_command()}</Button.Root>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content side="bottom" sideOffset={4}>
			{m.tooltip_command_detail()} <Kbd.Key>?</Kbd.Key>
		</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>

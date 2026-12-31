<script lang="ts">
	import * as Sheet from "@xurxomf/xvelte/components/sheet";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Sheet.Root>
	<Sheet.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.sheet_order_trigger()}</Button.Root>
		{/snippet}
	</Sheet.Trigger>
	<Sheet.Content>
		<Sheet.Header>
			<Sheet.Title>{m.sheet_order_title()}</Sheet.Title>
			<Sheet.Description>{m.sheet_order_detail()}</Sheet.Description>
		</Sheet.Header>
	</Sheet.Content>
</Sheet.Root>

<script lang="ts">
	import * as Sheet from "@xurxomf/xvelte/components/sheet";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Sheet.Root>
	<Sheet.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.sheet_shipping_trigger()}</Button.Root>
		{/snippet}
	</Sheet.Trigger>
	<Sheet.Content side="bottom" showCloseButton={false}>
		<Sheet.Header>
			<Sheet.Title>{m.sheet_shipping_title()}</Sheet.Title>
			<Sheet.Description>{m.sheet_shipping_detail()}</Sheet.Description>
		</Sheet.Header>
		<Sheet.Footer>
			<Sheet.Close>
				{#snippet child({ props })}
					<Button.Root variant="outline" {...props}>{m.dialog_done()}</Button.Root>
				{/snippet}
			</Sheet.Close>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>

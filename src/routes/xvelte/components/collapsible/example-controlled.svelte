<script lang="ts">
	import * as Collapsible from "@xurxomf/xvelte/components/collapsible";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let open = $state(false);
</script>

<Collapsible.Root bind:open class="space-y-3">
	<Collapsible.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props} variant="outline">{m.collapsible_delivery()}</Button.Root>
		{/snippet}
	</Collapsible.Trigger>
	<Collapsible.Content>
		<Typography.P>{m.collapsible_delivery_detail()}</Typography.P>
	</Collapsible.Content>

	<Button.Root variant="outline" onclick={() => (open = true)} disabled={open}>
		{m.collapsible_open()}
	</Button.Root>
</Collapsible.Root>

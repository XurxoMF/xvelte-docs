<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Popover from "@xurxomf/xvelte/components/popover";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<Popover.Root>
	<Popover.Trigger>
		{#snippet child({ props })}
			<Button.Root variant="outline" {...props}>{m.popover_storage_trigger()}</Button.Root>
		{/snippet}
	</Popover.Trigger>
	<Popover.Content aria-labelledby={id} aria-describedby={id + "-description"}>
		<Popover.Header>
			<Popover.Title {id}>{m.popover_storage_title()}</Popover.Title>
			<Popover.Description id={id + "-description"}>{m.popover_storage_detail()}</Popover.Description>
		</Popover.Header>
		<Popover.Close>
			{#snippet child({ props })}
				<Button.Root size="sm" variant="outline" {...props}>{m.dialog_done()}</Button.Root>
			{/snippet}
		</Popover.Close>
	</Popover.Content>
</Popover.Root>

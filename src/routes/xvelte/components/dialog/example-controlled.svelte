<script lang="ts">
	import * as Dialog from "@xurxomf/xvelte/components/dialog";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let open = $state(false);
	let updates = $state(false);
</script>

<Dialog.Root bind:open>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.dialog_notifications_trigger()}</Button.Root>
		{/snippet}
	</Dialog.Trigger>

	<Dialog.Content>
		<Dialog.Header>
			<Dialog.Title>{m.dialog_notifications_title()}</Dialog.Title>
			<Dialog.Description>{m.dialog_notifications_body()}</Dialog.Description>
		</Dialog.Header>

		<div class="flex items-center gap-2">
			<Checkbox.Root {id} bind:checked={updates} />
			<Label.Root for={id}>{m.checkbox_updates()}</Label.Root>
		</div>

		<Dialog.Footer>
			<Button.Root onclick={() => (open = false)}>{m.dialog_done()}</Button.Root>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>

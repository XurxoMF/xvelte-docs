<script lang="ts">
	import * as Dialog from "@xurxomf/xvelte/components/dialog";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Dialog.Root>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.dialog_shortcuts_trigger()}</Button.Root>
		{/snippet}
	</Dialog.Trigger>

	<Dialog.Portal>
		<Dialog.Overlay />
	</Dialog.Portal>

	<Dialog.Content showOverlay={false} showCloseButton={false}>
		<Dialog.Header>
			<Dialog.Title>{m.dialog_shortcuts_title()}</Dialog.Title>
			<Dialog.Description>{m.dialog_shortcuts_body()}</Dialog.Description>
		</Dialog.Header>

		<Dialog.Footer showCloseButton />
	</Dialog.Content>
</Dialog.Root>

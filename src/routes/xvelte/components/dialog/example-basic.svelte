<script lang="ts">
	import * as Dialog from "@xurxomf/xvelte/components/dialog";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Dialog.Root>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.dialog_project_trigger()}</Button.Root>
		{/snippet}
	</Dialog.Trigger>

	<Dialog.Content>
		<Dialog.Header>
			<Dialog.Title>{m.dialog_project_title()}</Dialog.Title>
			<Dialog.Description>{m.dialog_project_body()}</Dialog.Description>
		</Dialog.Header>

		<Dialog.Footer>
			<Dialog.Close>
				{#snippet child({ props })}
					<Button.Root variant="outline" {...props}>{m.dialog_done()}</Button.Root>
				{/snippet}
			</Dialog.Close>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>

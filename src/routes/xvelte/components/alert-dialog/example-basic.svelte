<script lang="ts">
	import * as AlertDialog from "@xurxomf/xvelte/components/alert-dialog";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	let open = $state(false);
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.alert_dialog_discard_trigger()}</Button.Root>
		{/snippet}
	</AlertDialog.Trigger>

	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>{m.alert_dialog_discard_title()}</AlertDialog.Title>
			<AlertDialog.Description>{m.alert_dialog_discard_detail()}</AlertDialog.Description>
		</AlertDialog.Header>

		<AlertDialog.Footer>
			<AlertDialog.Cancel>{m.alert_dialog_discard_cancel()}</AlertDialog.Cancel>
			<AlertDialog.Action variant="danger" onclick={() => (open = false)}>{m.alert_dialog_discard_confirm()}</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>

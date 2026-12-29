<script lang="ts">
	import * as AlertDialog from "@xurxomf/xvelte/components/alert-dialog";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { AlertWarningIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";

	let open = $state(false);
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.alert_dialog_sign_out_trigger()}</Button.Root>
		{/snippet}
	</AlertDialog.Trigger>

	<AlertDialog.Content size="sm">
		<AlertDialog.Header>
			<AlertDialog.Media>
				<AlertWarningIcon aria-hidden="true" />
			</AlertDialog.Media>
			<AlertDialog.Title>{m.alert_dialog_sign_out_title()}</AlertDialog.Title>
			<AlertDialog.Description>{m.alert_dialog_sign_out_detail()}</AlertDialog.Description>
		</AlertDialog.Header>

		<AlertDialog.Footer>
			<AlertDialog.Cancel>{m.alert_dialog_sign_out_cancel()}</AlertDialog.Cancel>
			<AlertDialog.Action onclick={() => (open = false)}>{m.alert_dialog_sign_out_confirm()}</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>

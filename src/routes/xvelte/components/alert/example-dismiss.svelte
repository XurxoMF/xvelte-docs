<script lang="ts">
	import * as Alert from "@xurxomf/xvelte/components/alert";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { CloseIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";

	let visible = $state(true);
</script>

{#if visible}
	<Alert.Root variant="success" role="status">
		<Alert.Title>{m.alert_draft()}</Alert.Title>
		<Alert.Description>{m.alert_draft_detail()}</Alert.Description>
		<Alert.Action>
			<Button.Root size="icon-sm" variant="ghost" aria-label={m.alert_dismiss_label()} onclick={() => (visible = false)}>
				<CloseIcon aria-hidden="true" />
			</Button.Root>
		</Alert.Action>
	</Alert.Root>
{:else}
	<Button.Root onclick={() => (visible = true)}>{m.alert_show()}</Button.Root>
{/if}

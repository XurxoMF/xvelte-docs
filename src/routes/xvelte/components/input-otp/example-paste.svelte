<script lang="ts">
	import * as InputOTP from "@xurxomf/xvelte/components/input-otp";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let code = $state("");
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.input_otp_code()}</Label.Root>
	<InputOTP.Root inputId={id} maxlength={6} pattern="^[0-9]+$" bind:value={code} pasteTransformer={(text) => text.replace(/[\s-]/g, "")}>
		{#snippet children({ cells })}
			<InputOTP.Group>
				{#each cells as cell (cell)}
					<InputOTP.Slot {cell} />
				{/each}
			</InputOTP.Group>
		{/snippet}
	</InputOTP.Root>
	<Typography.P role="status">{code.length === 6 ? m.input_otp_complete() : ""}</Typography.P>
</div>

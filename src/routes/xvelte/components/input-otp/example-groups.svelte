<script lang="ts">
	import * as InputOTP from "@xurxomf/xvelte/components/input-otp";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.input_otp_code()}</Label.Root>
	<InputOTP.Root inputId={id} maxlength={6} pattern="^[0-9]+$">
		{#snippet children({ cells })}
			<InputOTP.Group>
				{#each cells.slice(0, 3) as cell (cell)}
					<InputOTP.Slot {cell} />
				{/each}
			</InputOTP.Group>
			<InputOTP.Separator aria-hidden="true" />
			<InputOTP.Group>
				{#each cells.slice(3) as cell (cell)}
					<InputOTP.Slot {cell} />
				{/each}
			</InputOTP.Group>
		{/snippet}
	</InputOTP.Root>
</div>

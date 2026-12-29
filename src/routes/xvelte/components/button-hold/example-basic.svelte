<script lang="ts">
	import * as ButtonHold from "@xurxomf/xvelte/components/button-hold";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let completed = $state(false);
</script>

<div class="flex flex-wrap items-center gap-3">
	<ButtonHold.Root onComplete={() => (completed = true)}>{m.button_hold_confirm()}</ButtonHold.Root>
	<Typography.P role="status">{completed ? m.button_hold_confirmed() : ""}</Typography.P>
</div>

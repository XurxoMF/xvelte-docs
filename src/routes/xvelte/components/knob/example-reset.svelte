<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Knob from "@xurxomf/xvelte/components/knob";
	import { m } from "#lib/paraglide/messages.js";

	let value = $state(75);
</script>

<div class="flex flex-col items-center gap-2">
	<Knob.Root label={m.knob_brightness()} defaultValue={50} bind:value />
	<Button.Root size="sm" variant="outline" onclick={() => (value = 50)}>{m.button_form_reset()}</Button.Root>
</div>

<script lang="ts">
	import * as Toggle from "@xurxomf/xvelte/components/toggle";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let pressed = $state(false);
</script>

<div class="space-y-2">
	<Toggle.Root bind:pressed>{m.toggle_favorite()}</Toggle.Root>
	<Typography.P role="status">{pressed ? m.toggle_favorite_on() : m.toggle_favorite_off()}</Typography.P>
</div>

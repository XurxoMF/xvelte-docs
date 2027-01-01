<script lang="ts">
	import * as Toggle from "@xurxomf/xvelte/components/toggle";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="flex items-center gap-2">
	<Toggle.Root variant="outline" aria-label={m.toggle_pin()}>
		<span aria-hidden="true">★</span>
	</Toggle.Root>
	<Toggle.Root disabled>{m.toggle_locked()}</Toggle.Root>
</div>

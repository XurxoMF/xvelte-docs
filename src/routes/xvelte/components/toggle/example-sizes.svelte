<script lang="ts">
	import * as Toggle from "@xurxomf/xvelte/components/toggle";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="flex flex-wrap items-center gap-2">
	<Toggle.Root variant="outline" size="sm">{m.toggle_small()}</Toggle.Root>
	<Toggle.Root variant="outline">{m.toggle_medium()}</Toggle.Root>
	<Toggle.Root variant="outline" size="lg">{m.toggle_large()}</Toggle.Root>
</div>

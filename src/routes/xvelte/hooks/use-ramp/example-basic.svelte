<script lang="ts">
	import { onDestroy } from "svelte";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Progress from "@xurxomf/xvelte/components/progress";
	import { useRamp } from "@xurxomf/xvelte/hooks/use-ramp";
	import { m } from "#lib/paraglide/messages.js";

	let value = $state(0);
	const ramp = useRamp({
		increment: () => value++,
		canRamp: () => value < 100
	});

	onDestroy(ramp.reset);

	function resetCounter() {
		ramp.reset();
		value = 0;
	}
</script>

<div class="space-y-3">
	<div class="flex flex-wrap gap-2">
		<Button.Root onclick={ramp.start} disabled={ramp.active || value === 100}>{m.use_ramp_start()}</Button.Root>
		<Button.Root variant="outline" onclick={ramp.reset} disabled={!ramp.active}>{m.use_ramp_stop()}</Button.Root>
		<Button.Root variant="outline" onclick={resetCounter}>{m.use_ramp_restart()}</Button.Root>
	</div>
	<Progress.Root {value} aria-label={m.use_ramp_count()} />
</div>

<script lang="ts">
	import { onDestroy } from "svelte";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { useRamp } from "@xurxomf/xvelte/hooks/use-ramp";
	import { m } from "#lib/paraglide/messages.js";

	let value = $state(0);
	const ramp = useRamp({
		increment: () => value++,
		canRamp: () => true,
		startDelay: 300,
		minFrequency: 75,
		rampUpTime: 1500
	});

	onDestroy(ramp.reset);
</script>

<div class="space-y-3">
	<Button.Root
		onclick={() => value++}
		onpointerdown={(event) => {
			if (event.isPrimary && event.button === 0) ramp.start();
		}}
		onpointerup={ramp.reset}
		onpointerleave={ramp.reset}
		onpointercancel={ramp.reset}
	>
		{m.use_ramp_increment()}
	</Button.Root>
	<Typography.P>{m.use_ramp_count()} {value}</Typography.P>
</div>

<script lang="ts">
	import * as Slider from "@xurxomf/xvelte/components/slider";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let position = $state(20);
</script>

<div class="max-w-72 space-y-3">
	<Typography.P>{m.slider_playback()} {position} / 120 s</Typography.P>
	<Slider.Root type="single" bind:value={position} max={120} bufferValue={80} thumbLabel={m.slider_playback()} />
</div>

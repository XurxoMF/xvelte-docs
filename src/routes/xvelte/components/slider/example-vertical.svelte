<script lang="ts">
	import * as Slider from "@xurxomf/xvelte/components/slider";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let level = $state(60);
</script>

<div class="flex items-center gap-3">
	<div class="h-40">
		<Slider.Root type="single" orientation="vertical" bind:value={level} step={10} thumbLabel={m.slider_brightness()} />
	</div>
	<Typography.P>{m.slider_brightness()} {level}%</Typography.P>
</div>

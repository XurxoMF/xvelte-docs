<script lang="ts">
	import * as Slider from "@xurxomf/xvelte/components/slider";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let value = $state(40);
</script>

<div class="max-w-72 space-y-3">
	<Typography.P>{m.slider_volume()} {value}%</Typography.P>
	<Slider.Root type="single" bind:value step={5} thumbLabel={m.slider_volume()} />
</div>

<script lang="ts">
	import * as Slider from "@xurxomf/xvelte/components/slider";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let prices = $state([25, 75]);
</script>

<div class="max-w-72 space-y-3">
	<Typography.P>{m.slider_range()} {prices[0]}–{prices[1]} €</Typography.P>
	<Slider.Root
		type="multiple"
		bind:value={prices}
		step={5}
		thumbLabel={(index) => index === 0 ? m.slider_min_price() : m.slider_max_price()}
	/>
</div>

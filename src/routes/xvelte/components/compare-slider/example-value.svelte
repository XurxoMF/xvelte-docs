<script lang="ts">
	import * as CompareSlider from "@xurxomf/xvelte/components/compare-slider";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let reveal = $state(35);
</script>

<CompareSlider.Root bind:value={reveal} class="aspect-video max-w-lg">
	<CompareSlider.Item>
		<img src="/samples/pattern.webp" alt={m.aspect_ratio_image_alt()} class="size-full object-cover" draggable={false} />
	</CompareSlider.Item>
	<CompareSlider.Item target="second">
		<img src="/samples/pattern.webp" alt={m.compare_slider_gray()} class="size-full object-cover grayscale" draggable={false} />
	</CompareSlider.Item>
	<CompareSlider.Handle />
</CompareSlider.Root>
<Typography.P class="mt-2">{m.compare_slider_revealed()} {Math.round(reveal)}%</Typography.P>

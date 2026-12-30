<script lang="ts">
	import * as CompareSlider from "@xurxomf/xvelte/components/compare-slider";
	import { m } from "#lib/paraglide/messages.js";
</script>

<CompareSlider.Root class="aspect-video max-w-lg">
	<CompareSlider.Item>
		<img src="/samples/pattern.webp" alt={m.aspect_ratio_image_alt()} class="size-full object-cover" draggable={false} />
	</CompareSlider.Item>
	<CompareSlider.Item target="second">
		<img src="/samples/pattern.webp" alt={m.compare_slider_gray()} class="size-full object-cover grayscale" draggable={false} />
	</CompareSlider.Item>
	<CompareSlider.Handle />
</CompareSlider.Root>

<script lang="ts">
	import * as CompareSlider from "@xurxomf/xvelte/components/compare-slider";
	import { m } from "#lib/paraglide/messages.js";
</script>

<CompareSlider.Root orientation="vertical" class="aspect-square max-w-64">
	<CompareSlider.Item>
		<img src="/samples/pattern.webp" alt={m.aspect_ratio_image_alt()} class="size-full object-cover" draggable={false} />
	</CompareSlider.Item>
	<CompareSlider.Item target="second">
		<img src="/samples/pattern.webp" alt={m.compare_slider_gray()} class="size-full object-cover grayscale" draggable={false} />
	</CompareSlider.Item>
	<CompareSlider.Handle />
</CompareSlider.Root>

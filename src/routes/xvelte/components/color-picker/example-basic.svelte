<script lang="ts">
	import * as ColorPicker from "@xurxomf/xvelte/components/color-picker";
	import * as Typography from "@xurxomf/xvelte/components/typography";

	let color = $state("#4267D6");
</script>

<ColorPicker.Root bind:value={color} class="max-w-full">
	<ColorPicker.Gradient />
	<ColorPicker.ColorSlider />
	<div class="flex items-center gap-3">
		<ColorPicker.Preview />
		<Typography.InlineCode>{color}</Typography.InlineCode>
	</div>
</ColorPicker.Root>

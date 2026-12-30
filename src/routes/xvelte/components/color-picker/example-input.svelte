<script lang="ts">
	import * as ColorPicker from "@xurxomf/xvelte/components/color-picker";
	import * as Input from "@xurxomf/xvelte/components/input";
	import { m } from "#lib/paraglide/messages.js";
</script>

<ColorPicker.Root value="oklch(0.65 0.16 250)" defaultFormat="oklch" formats={["oklch"]} class="max-w-full">
	{#snippet children(color)}
		<div class="flex items-center gap-3">
			<ColorPicker.Preview />
			<Input.Root
				aria-label={m.color_picker_value_label()}
				bind:value={color.value}
				onblur={() => color.commitValue()}
			/>
		</div>
		<ColorPicker.ColorSlider />
	{/snippet}
</ColorPicker.Root>

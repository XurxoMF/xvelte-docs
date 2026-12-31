<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as PointPicker from "@xurxomf/xvelte/components/point-picker";
	import { m } from "#lib/paraglide/messages.js";

	let point = $state({ x: 50, y: 50 });
</script>

<div class="max-w-56 space-y-2">
	<PointPicker.Root label={m.point_picker_focal_point()} bind:value={point} showValue>
		<img class="size-full object-cover" src="/samples/pattern.webp" alt={m.aspect_ratio_image_alt()} />
	</PointPicker.Root>
	<Button.Root size="sm" variant="outline" onclick={() => (point = { x: 50, y: 50 })}>
		{m.button_form_reset()}
	</Button.Root>
</div>

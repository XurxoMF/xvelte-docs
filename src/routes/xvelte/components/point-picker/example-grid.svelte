<script lang="ts">
	import * as PointPicker from "@xurxomf/xvelte/components/point-picker";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="max-w-56 rounded-lg border">
	<PointPicker.Root
		label={m.point_picker_grid_label()}
		origin="bottom-left"
		maxX={10}
		maxY={10}
		stepX={2}
		stepY={2}
		gridX={2}
		gridY={2}
		defaultValue={{ x: 4, y: 4 }}
		showGrid
		showCrosshair
		showValue
	/>
</div>

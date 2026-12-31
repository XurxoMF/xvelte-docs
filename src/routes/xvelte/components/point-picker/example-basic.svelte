<script lang="ts">
	import * as PointPicker from "@xurxomf/xvelte/components/point-picker";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="max-w-56 rounded-lg border">
	<PointPicker.Root label={m.point_picker_coordinates()} showGrid showValue />
</div>

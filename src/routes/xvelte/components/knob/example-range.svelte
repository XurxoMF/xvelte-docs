<script lang="ts">
	import * as Knob from "@xurxomf/xvelte/components/knob";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Knob.Root label={m.knob_gain()} min={-12} max={12} step={3} value={0} />

<script lang="ts">
	import * as Knob from "@xurxomf/xvelte/components/knob";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Knob.Root label={m.knob_brightness()} value={35} />

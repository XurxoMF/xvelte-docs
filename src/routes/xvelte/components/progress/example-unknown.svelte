<script lang="ts">
	import * as Progress from "@xurxomf/xvelte/components/progress";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="space-y-2">
	<Typography.P {id}>{m.progress_waiting()}</Typography.P>
	<Progress.Root value={null} aria-labelledby={id} />
</div>

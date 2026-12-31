<script lang="ts">
	import * as Progress from "@xurxomf/xvelte/components/progress";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="space-y-2">
	<Typography.P {id}>{m.progress_upload()} 65%</Typography.P>
	<Progress.Root value={65} aria-labelledby={id} />
</div>

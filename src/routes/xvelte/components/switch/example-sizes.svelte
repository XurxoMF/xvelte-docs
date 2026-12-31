<script lang="ts">
	import * as Switch from "@xurxomf/xvelte/components/switch";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let compact = $state(true);
</script>

<div class="space-y-3">
	<div class="flex items-center gap-3">
		<Switch.Root id={id + "-compact"} size="sm" bind:checked={compact} />
		<Label.Root for={id + "-compact"}>{m.switch_compact()}</Label.Root>
	</div>
	<Typography.P role="status">{compact ? m.switch_compact_on() : m.switch_compact_off()}</Typography.P>
	<div class="flex items-center gap-3">
		<Switch.Root id={id + "-managed"} checked disabled />
		<Label.Root for={id + "-managed"}>{m.switch_managed()}</Label.Root>
	</div>
</div>

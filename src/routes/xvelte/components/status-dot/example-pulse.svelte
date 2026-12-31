<script lang="ts">
	import * as StatusDot from "@xurxomf/xvelte/components/status-dot";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	let connecting = $state(true);
</script>

<div class="space-y-3">
	<div role="status" class="flex items-center gap-2">
		<StatusDot.Root variant={connecting ? "info" : "success"} pulse={connecting} aria-hidden="true" />
		<Typography.P>{connecting ? m.status_dot_connecting() : m.status_dot_connected()}</Typography.P>
	</div>
	<Button.Root variant="outline" onclick={() => (connecting = !connecting)}>
		{connecting ? m.status_dot_connect() : m.status_dot_reconnect()}
	</Button.Root>
</div>

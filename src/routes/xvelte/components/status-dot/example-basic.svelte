<script lang="ts">
	import * as StatusDot from "@xurxomf/xvelte/components/status-dot";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="flex items-center gap-2">
	<StatusDot.Root variant="success" aria-hidden="true" />
	<Typography.P>{m.status_dot_operational()}</Typography.P>
</div>

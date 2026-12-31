<script lang="ts">
	import * as StatusDot from "@xurxomf/xvelte/components/status-dot";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const statuses = [
		{ variant: "default", label: m.status_dot_default() },
		{ variant: "success", label: m.status_dot_operational() },
		{ variant: "warning", label: m.status_dot_delayed() },
		{ variant: "error", label: m.status_dot_offline() },
		{ variant: "info", label: m.status_dot_connecting() },
		{ variant: "muted", label: m.status_dot_paused() },
	] as const;
</script>

<ul class="grid gap-2 sm:grid-cols-2">
	{#each statuses as { variant, label } (variant)}
		<li class="flex items-center gap-2">
			<StatusDot.Root {variant} aria-hidden="true" />
			<Typography.P>{label}</Typography.P>
		</li>
	{/each}
</ul>

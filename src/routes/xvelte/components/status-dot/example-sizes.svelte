<script lang="ts">
	import * as StatusDot from "@xurxomf/xvelte/components/status-dot";
	import * as Typography from "@xurxomf/xvelte/components/typography";
</script>

<div class="flex flex-wrap gap-4">
	<div class="flex items-center gap-2">
		<StatusDot.Root size="sm" aria-hidden="true" />
		<Typography.P>sm</Typography.P>
	</div>
	<div class="flex items-center gap-2">
		<StatusDot.Root size="md" aria-hidden="true" />
		<Typography.P>md</Typography.P>
	</div>
	<div class="flex items-center gap-2">
		<StatusDot.Root size="lg" aria-hidden="true" />
		<Typography.P>lg</Typography.P>
	</div>
</div>

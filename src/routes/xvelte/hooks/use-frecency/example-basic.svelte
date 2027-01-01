<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { UseFrecency } from "@xurxomf/xvelte/hooks/use-frecency";
	import { m } from "#lib/paraglide/messages.js";

	const ranking = new UseFrecency("xvelte-docs:destinations");
	const pages: Record<string, string> = {
		inbox: m.use_frecency_inbox(),
		calendar: m.use_frecency_calendar(),
		reports: m.use_frecency_reports()
	};
</script>

<div class="space-y-3">
	<div class="flex flex-wrap gap-2">
		{#each Object.entries(pages) as [id, label] (id)}
			<Button.Root onclick={() => ranking.use(id)}>{label}</Button.Root>
		{/each}
		<Button.Root variant="outline" onclick={() => ranking.clear()}>{m.use_frecency_reset()}</Button.Root>
	</div>
	<Typography.P role="status">
		{m.use_frecency_order()} {ranking.items.map((id) => pages[id]).join(", ") || "—"}
	</Typography.P>
</div>

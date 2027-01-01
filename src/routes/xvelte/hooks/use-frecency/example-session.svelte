<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { UseFrecency } from "@xurxomf/xvelte/hooks/use-frecency";
	import { m } from "#lib/paraglide/messages.js";

	const ranking = new UseFrecency("xvelte-docs:favorite-destination", {}, {
		storage: "session",
		maxItems: 1
	});
	const pages: Record<string, string> = { inbox: m.use_frecency_inbox(), reports: m.use_frecency_reports() };
</script>

<div class="space-y-3">
	<div class="flex flex-wrap gap-2">
		<Button.Root onclick={() => ranking.use("inbox")}>{pages.inbox}</Button.Root>
		<Button.Root onclick={() => ranking.use("reports")}>{pages.reports}</Button.Root>
	</div>
	<Typography.P role="status">
		{m.use_frecency_top()} {pages[ranking.items[0] ?? ""] ?? "—"}
	</Typography.P>
</div>

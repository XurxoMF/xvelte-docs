<script lang="ts">
	import * as ScrollArea from "@xurxomf/xvelte/components/scroll-area";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const builds = Array.from({ length: 8 }, (_, index) => index + 1);
</script>

<ScrollArea.Root type="always" class="h-32 max-w-64">
	<ScrollArea.Viewport tabindex={0} role="region" aria-label={m.scroll_area_logs()}>
		<div class="w-max space-y-1 pr-3 pb-3">
			{#each builds as build (build)}
				<Typography.P>#{build} {m.scroll_area_log_entry()}</Typography.P>
			{/each}
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.ScrollbarVertical />
	<ScrollArea.ScrollbarHorizontal />
</ScrollArea.Root>

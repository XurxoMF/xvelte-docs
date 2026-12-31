<script lang="ts">
	import * as ScrollArea from "@xurxomf/xvelte/components/scroll-area";
	import * as Badge from "@xurxomf/xvelte/components/badge";
	import { m } from "#lib/paraglide/messages.js";

	const sections = [
		m.scroll_area_overview(),
		m.scroll_area_activity(),
		m.scroll_area_projects(),
		m.scroll_area_history()
	];
</script>

<ScrollArea.Root type="always" class="max-w-56">
	<ScrollArea.Viewport tabindex={0} role="region" aria-label={m.scroll_area_sections()}>
		<div class="flex w-max gap-2 pb-3">
			{#each sections as section (section)}
				<Badge.Root variant="outline">{section}</Badge.Root>
			{/each}
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.ScrollbarHorizontal />
</ScrollArea.Root>

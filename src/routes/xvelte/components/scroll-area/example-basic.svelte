<script lang="ts">
	import * as ScrollArea from "@xurxomf/xvelte/components/scroll-area";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const versions = Array.from({ length: 10 }, (_, index) => "2." + (9 - index));
</script>

<ScrollArea.Root type="auto" class="h-36 max-w-64">
	<ScrollArea.Viewport tabindex={0} role="region" aria-label={m.scroll_area_releases()}>
		<div class="space-y-1">
			{#each versions as version (version)}
				<Typography.P>{m.scroll_area_release()} {version}</Typography.P>
			{/each}
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.ScrollbarVertical />
</ScrollArea.Root>

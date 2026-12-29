<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import { ZoomInIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";

	const textSizes = ["xs", "sm", "default", "lg"] satisfies Button.RootSizes[];
	const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] satisfies Button.RootSizes[];
</script>

<div class="space-y-3">
	<div class="flex flex-wrap items-center gap-2">
		{#each textSizes as size (size)}
			<Button.Root {size}>
				<ZoomInIcon data-icon="inline-start" aria-hidden="true" />
				{size}
			</Button.Root>
		{/each}
	</div>

	<div class="flex flex-wrap items-center gap-2">
		{#each iconSizes as size (size)}
			<Button.Root {size} aria-label={m.button_zoom_in()}>
				<ZoomInIcon aria-hidden="true" />
			</Button.Root>
		{/each}
	</div>
</div>

<script lang="ts">
	import * as AspectRatio from "@xurxomf/xvelte/components/aspect-ratio";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="max-w-md">
	<AspectRatio.Root ratio={4 / 3} class="size-full object-cover">
		{#snippet child({ props })}
			<img {...props} src="/samples/pattern.webp" alt={m.aspect_ratio_image_alt()} />
		{/snippet}
	</AspectRatio.Root>
</div>

<script lang="ts">
	import * as AspectRatio from "@xurxomf/xvelte/components/aspect-ratio";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="max-w-48">
	<AspectRatio.Root>
		<img src="/samples/pattern.webp" alt={m.aspect_ratio_image_alt()} class="size-full object-cover" />
	</AspectRatio.Root>
</div>

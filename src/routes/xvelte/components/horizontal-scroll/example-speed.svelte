<script lang="ts">
	import * as Badge from "@xurxomf/xvelte/components/badge";
	import * as HorizontalScroll from "@xurxomf/xvelte/components/horizontal-scroll";
	import { m } from "#lib/paraglide/messages.js";
</script>

<HorizontalScroll.Root sensitivity={2} damping={0.25} class="max-w-sm gap-2" role="region" aria-label={m.horizontal_scroll_topics()} tabindex={0}>
	<Badge.Root variant="secondary">{m.docs_components()}</Badge.Root>
	<Badge.Root variant="secondary">{m.docs_hooks()}</Badge.Root>
	<Badge.Root variant="secondary">{m.docs_utilities()}</Badge.Root>
	<Badge.Root variant="secondary">{m.docs_guides()}</Badge.Root>
	<Badge.Root variant="secondary">{m.docs_installation()}</Badge.Root>
	<Badge.Root variant="secondary">{m.horizontal_scroll_accessibility()}</Badge.Root>
	<Badge.Root variant="secondary">{m.docs_examples()}</Badge.Root>
	<Badge.Root variant="secondary">{m.horizontal_scroll_configuration()}</Badge.Root>
	<Badge.Root variant="secondary">{m.horizontal_scroll_localization()}</Badge.Root>
</HorizontalScroll.Root>

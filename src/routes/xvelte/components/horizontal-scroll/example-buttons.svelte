<script lang="ts">
	import * as Badge from "@xurxomf/xvelte/components/badge";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as HorizontalScroll from "@xurxomf/xvelte/components/horizontal-scroll";
	import { m } from "#lib/paraglide/messages.js";

	let strip = $state<HTMLDivElement | null>(null);
</script>

<HorizontalScroll.Root bind:ref={strip} class="max-w-sm gap-2" role="region" aria-label={m.horizontal_scroll_topics()} tabindex={0}>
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

<div class="mt-3 flex gap-2">
	<Button.Root size="sm" variant="outline" onclick={() => strip?.scrollBy({ left: -160 })}>{m.xvelte_warm_koala_previous()}</Button.Root>
	<Button.Root size="sm" variant="outline" onclick={() => strip?.scrollBy({ left: 160 })}>{m.xvelte_young_elm_next()}</Button.Root>
</div>

<script lang="ts">
	import * as Skeleton from "@xurxomf/xvelte/components/skeleton";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div role="region" aria-busy="true" aria-label={m.skeleton_article_loading()}>
	<div class="max-w-64 space-y-3" aria-hidden="true">
		<Skeleton.Root class="aspect-video w-full motion-reduce:animate-none" />
		<Skeleton.Root class="h-4 w-2/3 motion-reduce:animate-none" />
		<Skeleton.Root class="h-3 w-full motion-reduce:animate-none" />
	</div>
</div>

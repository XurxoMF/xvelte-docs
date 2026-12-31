<script lang="ts">
	import * as Skeleton from "@xurxomf/xvelte/components/skeleton";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	let loading = $state(true);
</script>

<div class="space-y-3">
	<Button.Root variant="outline" onclick={() => (loading = !loading)}>
		{loading ? m.skeleton_show_content() : m.skeleton_show_loading()}
	</Button.Root>
	<div role="region" aria-label={m.skeleton_project()} aria-busy={loading}>
		{#if loading}
			<Skeleton.Root class="h-5 w-36" aria-hidden="true" />
		{:else}
			<Typography.P>{m.skeleton_project_name()}</Typography.P>
		{/if}
	</div>
</div>

<script lang="ts">
	import * as Walkthrough from "@xurxomf/xvelte/components/walkthrough";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Badge from "@xurxomf/xvelte/components/badge";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const steps: Walkthrough.Step[] = [
		{ target: id + "-projects", title: m.walkthrough_projects(), description: m.walkthrough_projects_detail() },
		{ target: id + "-activity", title: m.walkthrough_activity(), description: m.walkthrough_activity_detail(), position: "top" },
	];
	let open = $state(false);
	let completed = $state(false);
</script>

<div class="space-y-3">
	<div class="flex flex-wrap gap-3">
		<Badge.Root id={id + "-projects"}>{m.walkthrough_projects()}</Badge.Root>
		<Badge.Root id={id + "-activity"}>{m.walkthrough_activity()}</Badge.Root>
	</div>
	<Button.Root onclick={() => (open = true)}>{m.walkthrough_start()}</Button.Root>
	{#if completed}<Typography.P role="status">{m.walkthrough_completed()}</Typography.P>{/if}
</div>

<Walkthrough.Root {steps} bind:open padding={4} onComplete={() => (completed = true)} />

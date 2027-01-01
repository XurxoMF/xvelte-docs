<script lang="ts">
	import * as Walkthrough from "@xurxomf/xvelte/components/walkthrough";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Badge from "@xurxomf/xvelte/components/badge";
	import * as Card from "@xurxomf/xvelte/components/card";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const steps = [{ target: id, title: m.walkthrough_shortcuts(), description: m.walkthrough_shortcuts_detail() }];
	let open = $state(false);
</script>

<div class="flex flex-wrap items-center gap-3">
	<Badge.Root {id}>{m.walkthrough_shortcuts()}</Badge.Root>
	<Button.Root variant="outline" onclick={() => (open = true)}>{m.walkthrough_show_tip()}</Button.Root>
</div>

<Walkthrough.Root {steps} bind:open showOverlay={false}>
	{#snippet children(tour)}
		<Card.Root>
			<Card.Header>
				<Card.Title>{tour.currentStep?.title}</Card.Title>
				<Card.Description>{tour.currentStep?.description}</Card.Description>
			</Card.Header>
			<Card.Footer class="gap-2">
				<Button.Root variant="outline" onclick={tour.close}>{m.walkthrough_dismiss()}</Button.Root>
				<Button.Root onclick={tour.next}>{m.xvelte_flint_dove_finish()}</Button.Root>
			</Card.Footer>
		</Card.Root>
	{/snippet}
</Walkthrough.Root>

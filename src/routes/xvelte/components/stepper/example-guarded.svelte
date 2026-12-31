<script lang="ts">
	import * as Stepper from "@xurxomf/xvelte/components/stepper";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let step = $state(1);
	let checked = $state(false);
</script>

<Stepper.Root bind:step>
	<Stepper.Nav role="group" aria-label={m.stepper_review_name()}>
		<Stepper.Item>
			<Stepper.Trigger disabled>
				<Stepper.Indicator aria-hidden="true">1</Stepper.Indicator>
				<Stepper.Title>{m.stepper_review()}</Stepper.Title>
			</Stepper.Trigger>
			<Stepper.Separator aria-hidden="true" />
		</Stepper.Item>
		<Stepper.Item>
			<Stepper.Trigger disabled>
				<Stepper.Indicator aria-hidden="true">2</Stepper.Indicator>
				<Stepper.Title>{m.stepper_confirm()}</Stepper.Title>
			</Stepper.Trigger>
		</Stepper.Item>
	</Stepper.Nav>
	{#if step === 1}
		<div class="my-4 flex items-center gap-2">
			<Checkbox.Root {id} bind:checked />
			<Label.Root for={id}>{m.stepper_checked()}</Label.Root>
		</div>
	{:else}
		<Typography.P class="my-4" role="status">{m.stepper_ready()}</Typography.P>
	{/if}
	<div class="flex justify-between gap-2">
		<Stepper.Previous>{m.stepper_previous()}</Stepper.Previous>
		<Stepper.Next disabled={step === 1 && !checked}>{m.stepper_next()}</Stepper.Next>
	</div>
</Stepper.Root>

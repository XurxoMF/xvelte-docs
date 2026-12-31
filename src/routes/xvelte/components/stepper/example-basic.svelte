<script lang="ts">
	import * as Stepper from "@xurxomf/xvelte/components/stepper";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const steps = [
		{ title: m.stepper_account(), description: m.stepper_account_short(), detail: m.stepper_account_detail() },
		{ title: m.stepper_plan(), description: m.stepper_plan_short(), detail: m.stepper_plan_detail() },
		{ title: m.stepper_review(), description: m.stepper_review_short(), detail: m.stepper_review_detail() },
	];
	let step = $state(1);
</script>

<Stepper.Root bind:step>
	<Stepper.Nav role="group" aria-label={m.stepper_setup_name()}>
		{#each steps as item, index (item.title)}
			<Stepper.Item>
				<Stepper.Trigger>
					<Stepper.Indicator aria-hidden="true">{index + 1}</Stepper.Indicator>
					<Stepper.Title>{item.title}</Stepper.Title>
					<Stepper.Description>{item.description}</Stepper.Description>
				</Stepper.Trigger>
				<Stepper.Separator aria-hidden="true" />
			</Stepper.Item>
		{/each}
	</Stepper.Nav>
	<Typography.P class="my-4" role="status">{steps[step - 1].detail}</Typography.P>
	<div class="flex justify-between gap-2">
		<Stepper.Previous>{m.stepper_previous()}</Stepper.Previous>
		<Stepper.Next>{m.stepper_next()}</Stepper.Next>
	</div>
</Stepper.Root>

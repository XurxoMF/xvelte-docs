<script lang="ts">
	import * as Stepper from "@xurxomf/xvelte/components/stepper";
	import { m } from "#lib/paraglide/messages.js";

	const steps = [m.stepper_upload(), m.stepper_preview(), m.stepper_import()];
</script>

<Stepper.Root orientation="vertical">
	<Stepper.Nav role="group" aria-label={m.stepper_import_name()}>
		{#each steps as title, index (title)}
			<Stepper.Item>
				<Stepper.Trigger>
					<Stepper.Indicator aria-hidden="true">{index + 1}</Stepper.Indicator>
					<Stepper.Title>{title}</Stepper.Title>
				</Stepper.Trigger>
				<Stepper.Separator aria-hidden="true" />
			</Stepper.Item>
		{/each}
	</Stepper.Nav>
</Stepper.Root>

<script lang="ts">
	import * as RadioGroup from "@xurxomf/xvelte/components/radio-group";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let selection = $state<FormDataEntryValue | null>(null);

	function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		selection = new FormData(event.currentTarget).get("plan");
	}
</script>

<form class="relative space-y-3" onsubmit={submit}>
	<Typography.P {id}>{m.radio_group_plan()}</Typography.P>
	<RadioGroup.Root name="plan" required aria-labelledby={id}>
		<div class="flex items-center gap-2">
			<RadioGroup.Item id={id + "-monthly"} value="monthly" />
			<Label.Root for={id + "-monthly"}>{m.radio_group_monthly()}</Label.Root>
		</div>
		<div class="flex items-center gap-2">
			<RadioGroup.Item id={id + "-yearly"} value="yearly" />
			<Label.Root for={id + "-yearly"}>{m.radio_group_yearly()}</Label.Root>
		</div>
	</RadioGroup.Root>
	<Button.Root type="submit">{m.radio_group_submit()}</Button.Root>
	<Typography.P role="status">
		{#if selection}{selection === "yearly" ? m.radio_group_yearly() : m.radio_group_monthly()}{/if}
	</Typography.P>
</form>

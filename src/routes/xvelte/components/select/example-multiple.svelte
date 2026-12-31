<script lang="ts">
	import * as Select from "@xurxomf/xvelte/components/select";
	import { m } from "#lib/paraglide/messages.js";

	let values = $state<string[]>([]);
	const options = [
		{ value: "design", label: m.select_design() },
		{ value: "engineering", label: m.select_engineering() },
		{ value: "support", label: m.select_support() },
	];
</script>

<Select.Root type="multiple" bind:value={values}>
	<Select.Trigger aria-label={m.select_teams()}>
		{options.filter((option) => values.includes(option.value)).map((option) => option.label).join(", ") ||
			m.select_teams_placeholder()}
	</Select.Trigger>
	<Select.Content>
		{#each options as option (option.value)}
			<Select.Item {...option} />
		{/each}
	</Select.Content>
</Select.Root>

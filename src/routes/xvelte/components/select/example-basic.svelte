<script lang="ts">
	import * as Select from "@xurxomf/xvelte/components/select";
	import { m } from "#lib/paraglide/messages.js";

	let value = $state("");
	const options = [
		{ value: "standard", label: m.select_standard() },
		{ value: "express", label: m.select_express() },
	];
</script>

<Select.Root type="single" items={options} bind:value>
	<Select.Trigger aria-label={m.select_delivery()}>
		{options.find((option) => option.value === value)?.label ?? m.select_placeholder()}
	</Select.Trigger>
	<Select.Content>
		{#each options as option (option.value)}
			<Select.Item {...option} />
		{/each}
	</Select.Content>
</Select.Root>

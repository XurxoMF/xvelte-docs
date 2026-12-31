<script lang="ts">
	import * as Select from "@xurxomf/xvelte/components/select";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const sizes = [
		{ value: "a6", label: "A6" },
		{ value: "a5", label: "A5" },
		{ value: "a4", label: "A4" },
		{ value: "a3", label: "A3" },
		{ value: "letter", label: m.select_letter() },
		{ value: "legal", label: m.select_legal(), disabled: true },
		{ value: "tabloid", label: m.select_tabloid() },
	];
	let value = $state("a4");
</script>

<div {id}></div>

<Select.Root type="single" items={sizes} bind:value>
	<Select.Trigger aria-label={m.select_paper_size()}>
		{sizes.find((size) => size.value === value)?.label}
	</Select.Trigger>
	<Select.Portal to={"#" + id}>
		<Select.Content class="flex max-h-52 flex-col" portalProps={{ disabled: true }}>
			<Select.Label>{m.select_paper_size()}</Select.Label>
			<Select.Group>
				<Select.GroupHeading>{m.select_iso()}</Select.GroupHeading>
				{#each sizes.slice(0, 4) as size (size.value)}
					<Select.Item {...size} />
				{/each}
			</Select.Group>
			<Select.Separator decorative />
			<Select.Group>
				<Select.GroupHeading>{m.select_north_america()}</Select.GroupHeading>
				{#each sizes.slice(4) as size (size.value)}
					<Select.Item {...size} />
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Portal>
</Select.Root>

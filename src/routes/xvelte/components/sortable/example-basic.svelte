<script lang="ts">
	import * as Sortable from "@xurxomf/xvelte/components/sortable";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const tasks = [
		{ id: 1, label: m.sortable_outline() },
		{ id: 2, label: m.sortable_draft() },
		{ id: 3, label: m.sortable_review() },
	];
	let order = $state<Sortable.SortableOrder>([]);
	const ordered = $derived(Sortable.orderItems(tasks, order, (task) => task.id));
</script>

<Sortable.Root bind:order aria-label={m.sortable_tasks()}>
	{#each ordered as task (task.id)}
		<Sortable.Item id={task.id} class="flex items-center justify-between gap-2" aria-label={task.label}>
			<Typography.P>{task.label}</Typography.P>
			<Sortable.DragHandle aria-label={m.sortable_move() + " " + task.label} />
		</Sortable.Item>
	{/each}
</Sortable.Root>

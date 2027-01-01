<script lang="ts">
	import { shortcut } from "@xurxomf/xvelte/attachments/shortcut";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Kbd from "@xurxomf/xvelte/components/kbd";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let area = $state<HTMLElement>();
	let count = $state(0);
	function increase() {
		count += 1;
	}
	function decrease() {
		count -= 1;
	}

	function when(event: KeyboardEvent) {
		const target = event.target;
		return (
			!event.repeat &&
			target instanceof HTMLElement &&
			area?.contains(target) === true &&
			!target.closest("input, textarea, select") &&
			!target.isContentEditable
		);
	}
</script>

<svelte:window
	{@attach shortcut([
		{ key: "j", shift: true, action: increase, when },
		{ key: "k", shift: true, action: decrease, when },
	])}
/>

<div bind:this={area} class="space-y-3">
	<div class="flex flex-wrap gap-2">
		<Button.Root variant="outline" aria-keyshortcuts="Shift+J" onclick={increase}>
			{m.shortcut_increase()} <Kbd.Group><Kbd.Key>Shift</Kbd.Key><Kbd.Key>J</Kbd.Key></Kbd.Group>
		</Button.Root>
		<Button.Root variant="outline" aria-keyshortcuts="Shift+K" onclick={decrease}>
			{m.shortcut_decrease()} <Kbd.Group><Kbd.Key>Shift</Kbd.Key><Kbd.Key>K</Kbd.Key></Kbd.Group>
		</Button.Root>
	</div>
	<Typography.P role="status">{m.shortcut_count()} {count}</Typography.P>
	<div class="space-y-2">
		<Label.Root for={id}>{m.shortcut_notes()}</Label.Root>
		<Input.Root {id} />
	</div>
</div>

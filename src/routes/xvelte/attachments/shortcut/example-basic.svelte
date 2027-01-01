<script lang="ts">
	import { shortcut } from "@xurxomf/xvelte/attachments/shortcut";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Kbd from "@xurxomf/xvelte/components/kbd";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let open = $state(false);

	function toggle() {
		open = !open;
	}
	function canToggle(event: KeyboardEvent) {
		const target = event.target;
		const editing = target instanceof HTMLElement &&
			(target.isContentEditable || target.closest("input, textarea, select"));
		return !event.repeat && !editing;
	}
</script>

<svelte:window
	{@attach shortcut({
		key: "F2",
		action: toggle,
		when: canToggle,
	})}
/>

<div class="space-y-2">
	<Button.Root aria-expanded={open} aria-keyshortcuts="F2" onclick={toggle}>
		{m.shortcut_toggle_details()} <Kbd.Key>F2</Kbd.Key>
	</Button.Root>
	{#if open}<Typography.P role="status">{m.shortcut_details_visible()}</Typography.P>{/if}
</div>

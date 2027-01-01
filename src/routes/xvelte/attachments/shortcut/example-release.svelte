<script lang="ts">
	import { shortcut } from "@xurxomf/xvelte/attachments/shortcut";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Kbd from "@xurxomf/xvelte/components/kbd";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let button = $state<HTMLElement | null>(null);
	let count = $state(0);
	function increment() {
		count += 1;
	}
</script>

<svelte:window
	{@attach shortcut({
		key: "r",
		event: "keyup",
		preventDefault: false,
		action: increment,
		when: (event) => event.target === button,
	})}
/>

<div class="space-y-2">
	<Button.Root bind:ref={button} aria-keyshortcuts="R" onclick={increment}>
		{m.shortcut_record()} <Kbd.Key>R</Kbd.Key>
	</Button.Root>
	<Typography.P role="status">{m.shortcut_recorded()} {count}</Typography.P>
</div>

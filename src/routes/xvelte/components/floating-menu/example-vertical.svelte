<script lang="ts">
	import * as Badge from "@xurxomf/xvelte/components/badge";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as FloatingMenu from "@xurxomf/xvelte/components/floating-menu";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let grid = $state(false);
	let guides = $state(false);

	function reset() {
		grid = false;
		guides = false;
	}
</script>

<div class="relative flex min-h-40 flex-col items-center justify-center pl-24">
	<Typography.P>{m.floating_menu_layers()}</Typography.P>
	<div class="flex flex-wrap gap-1" role="status">
		{#if grid}<Badge.Root>{m.floating_menu_grid()}</Badge.Root>{/if}
		{#if guides}<Badge.Root>{m.floating_menu_guides()}</Badge.Root>{/if}
	</div>
	<FloatingMenu.Root position="left" orientation="vertical">
		<FloatingMenu.Group>
			<Button.Root variant="ghost" aria-pressed={grid} onclick={() => (grid = !grid)}>{m.floating_menu_grid()}</Button.Root>
			<Button.Root variant="ghost" aria-pressed={guides} onclick={() => (guides = !guides)}>{m.floating_menu_guides()}</Button.Root>
		</FloatingMenu.Group>
		<FloatingMenu.Group>
			<Button.Root variant="ghost" onclick={reset}>{m.button_form_reset()}</Button.Root>
		</FloatingMenu.Group>
	</FloatingMenu.Root>
</div>

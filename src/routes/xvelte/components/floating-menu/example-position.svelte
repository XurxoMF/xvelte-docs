<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as FloatingMenu from "@xurxomf/xvelte/components/floating-menu";
	import { m } from "#lib/paraglide/messages.js";

	let position = $state<FloatingMenu.RootPositions>("top-left");
</script>

<div class="relative min-h-36">
	<FloatingMenu.Root {position}>
		<FloatingMenu.Group>
			<Button.Root variant="ghost" onclick={() => (position = position === "top-left" ? "bottom-right" : "top-left")}>
				{m.floating_menu_move()}
			</Button.Root>
		</FloatingMenu.Group>
	</FloatingMenu.Root>
</div>

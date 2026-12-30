<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as FloatingMenu from "@xurxomf/xvelte/components/floating-menu";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { ZoomInIcon, ZoomOutIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";

	let zoom = $state(100);
</script>

<div class="relative flex min-h-36 items-center justify-center">
	<Typography.P role="status">{m.floating_menu_zoom()} {zoom}%</Typography.P>
	<FloatingMenu.Root>
		<FloatingMenu.Group role="group" aria-label={m.floating_menu_zoom()}>
			<Button.Root size="icon" variant="ghost" aria-label={m.button_group_zoom_out()} disabled={zoom === 50} onclick={() => (zoom -= 25)}>
				<ZoomOutIcon aria-hidden="true" />
			</Button.Root>
			<Button.Root size="icon" variant="ghost" aria-label={m.button_group_zoom_in()} disabled={zoom === 200} onclick={() => (zoom += 25)}>
				<ZoomInIcon aria-hidden="true" />
			</Button.Root>
		</FloatingMenu.Group>
	</FloatingMenu.Root>
</div>

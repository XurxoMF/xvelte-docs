<script lang="ts">
	import * as ButtonGroup from "@xurxomf/xvelte/components/button-group";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<ButtonGroup.Root orientation="vertical" aria-label={m.button_group_zoom()}>
	<Button.Root variant="outline">{m.button_group_zoom_in()}</Button.Root>
	<ButtonGroup.Separator orientation="horizontal" decorative />
	<Button.Root variant="outline">{m.button_group_zoom_out()}</Button.Root>
</ButtonGroup.Root>

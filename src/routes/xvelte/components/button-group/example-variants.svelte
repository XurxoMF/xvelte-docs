<script lang="ts">
	import * as ButtonGroup from "@xurxomf/xvelte/components/button-group";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="flex flex-wrap gap-3">
	<ButtonGroup.Root aria-label={m.button_group_variants_filled()}>
		<Button.Root>default</Button.Root>
		<Button.Root variant="secondary">secondary</Button.Root>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={m.button_group_variants_light()}>
		<Button.Root variant="outline">outline</Button.Root>
		<Button.Root variant="ghost">ghost</Button.Root>
		<Button.Root variant="link">link</Button.Root>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={m.button_group_variants_status()}>
		<Button.Root variant="danger">danger</Button.Root>
		<Button.Root variant="warning">warning</Button.Root>
		<Button.Root variant="success">success</Button.Root>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={m.button_group_variants_emphasis()}>
		<Button.Root variant="info">info</Button.Root>
		<Button.Root variant="important">important</Button.Root>
	</ButtonGroup.Root>
</div>

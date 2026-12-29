<script lang="ts">
	import * as ButtonGroup from "@xurxomf/xvelte/components/button-group";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<ButtonGroup.Root aria-label={m.button_group_document_actions()}>
	<Button.Root variant="outline">{m.button_group_save()}</Button.Root>
	<Button.Root variant="outline">{m.button_group_preview()}</Button.Root>
</ButtonGroup.Root>

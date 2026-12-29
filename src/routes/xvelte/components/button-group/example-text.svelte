<script lang="ts">
	import * as ButtonGroup from "@xurxomf/xvelte/components/button-group";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<ButtonGroup.Root aria-label={m.button_group_export()}>
	<ButtonGroup.Text>{m.button_group_export()}</ButtonGroup.Text>
	<Button.Root variant="outline">CSV</Button.Root>
	<Button.Root variant="outline">PDF</Button.Root>
</ButtonGroup.Root>

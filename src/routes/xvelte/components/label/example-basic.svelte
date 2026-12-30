<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.field_display_name()}</Label.Root>
	<Input.Root {id} autocomplete="name" />
</div>

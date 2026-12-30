<script lang="ts">
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let indeterminate = $state(true);
</script>

<div class="flex items-center gap-2">
	<Checkbox.Root {id} bind:indeterminate />
	<Label.Root for={id}>{m.checkbox_all()}</Label.Root>
</div>

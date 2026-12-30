<script lang="ts">
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="flex items-center gap-2">
	<Checkbox.Root {id} />
	<Label.Root for={id}>{m.checkbox_updates()}</Label.Root>
</div>

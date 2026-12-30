<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let quantity = $state<number | undefined>(2);
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.input_quantity()}</Label.Root>
	<Input.Root {id} type="number" min={1} bind:value={quantity} />
	<Typography.P role="status">{m.input_quantity_selected()} {quantity ?? "—"}</Typography.P>
</div>

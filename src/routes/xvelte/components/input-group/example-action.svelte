<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let query = $state("Xvelte");
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.input_group_search()}</Label.Root>
	<InputGroup.Root>
		<Input.Root {id} bind:value={query} />
		<InputGroup.Addon align="inline-end">
			<Button.Root size="xs" variant="ghost" onclick={() => (query = "")}>{m.input_group_clear()}</Button.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>

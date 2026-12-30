<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.input_group_address()}</Label.Root>
	<InputGroup.Root>
		<InputGroup.Addon>
			<InputGroup.Text id={id + "-prefix"}>https://</InputGroup.Text>
		</InputGroup.Addon>
		<Input.Root {id} inputmode="url" aria-describedby={id + "-prefix"} placeholder="example.com" />
	</InputGroup.Root>
</div>

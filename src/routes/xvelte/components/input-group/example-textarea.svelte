<script lang="ts">
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Textarea from "@xurxomf/xvelte/components/textarea";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let message = $state("");
</script>

<InputGroup.Root>
	<InputGroup.Addon align="block-start">
		<Label.Root for={id}>{m.input_group_message()}</Label.Root>
	</InputGroup.Addon>
	<Textarea.Root {id} bind:value={message} maxlength={160} aria-describedby={id + "-count"} />
	<InputGroup.Addon align="block-end">
		<InputGroup.Text id={id + "-count"}>{message.length} / 160</InputGroup.Text>
	</InputGroup.Addon>
</InputGroup.Root>

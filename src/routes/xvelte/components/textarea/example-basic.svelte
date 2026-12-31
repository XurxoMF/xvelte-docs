<script lang="ts">
	import * as Textarea from "@xurxomf/xvelte/components/textarea";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.textarea_message()}</Label.Root>
	<Textarea.Root {id} placeholder={m.textarea_message_placeholder()} />
</div>

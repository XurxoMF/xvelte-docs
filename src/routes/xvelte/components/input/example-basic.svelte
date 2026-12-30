<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.field_email()}</Label.Root>
	<Input.Root {id} type="email" name="email" autocomplete="email" placeholder="ada@example.com" />
</div>

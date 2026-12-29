<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const nameId = $props.id();
	let saved = $state(false);
</script>

<form
	class="max-w-sm space-y-3"
	onsubmit={(event) => {
		event.preventDefault();
		saved = true;
	}}
	onreset={() => (saved = false)}
>
	<div class="space-y-2">
		<Label.Root for={nameId}>{m.button_form_name()}</Label.Root>
		<Input.Root id={nameId} name="name" required oninput={() => (saved = false)} />
	</div>

	<div class="flex flex-wrap gap-2">
		<Button.Root type="submit">{m.button_form_save()}</Button.Root>
		<Button.Root type="reset" variant="outline">{m.button_form_reset()}</Button.Root>
	</div>

	<Typography.P role="status">{saved ? m.button_form_saved() : ""}</Typography.P>
</form>

<script lang="ts">
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let result = $state("");

	function save(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		const updates = new FormData(event.currentTarget).get("updates");
		result = updates === "email" ? m.checkbox_saved_on() : m.checkbox_saved_off();
	}
</script>

<form class="space-y-3" onsubmit={save}>
	<div class="flex items-center gap-2">
		<Checkbox.Root {id} name="updates" value="email" />
		<Label.Root for={id}>{m.checkbox_updates()}</Label.Root>
	</div>
	<Button.Root type="submit">{m.checkbox_save()}</Button.Root>
	<Typography.P role="status">{result}</Typography.P>
</form>

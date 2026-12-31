<script lang="ts">
	import * as Switch from "@xurxomf/xvelte/components/switch";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let saved = $state(false);

	function save(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		saved = new FormData(event.currentTarget).get("backup") === "yes";
	}
</script>

<form class="relative space-y-3" onsubmit={save}>
	<div class="flex items-center gap-3">
		<Switch.Root {id} name="backup" value="yes" required />
		<Label.Root for={id}>{m.switch_backups()}</Label.Root>
	</div>
	<Button.Root type="submit">{m.button_save_changes()}</Button.Root>
	{#if saved}<Typography.P role="status">{m.switch_backups_enabled()}</Typography.P>{/if}
</form>

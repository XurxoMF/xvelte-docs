<script lang="ts">
	import * as Command from "@xurxomf/xvelte/components/command";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	let open = $state(false);
</script>

<Button.Root onclick={() => (open = true)}>{m.command_open()}</Button.Root>

<Command.Dialog bind:open label={m.command_workspace()} showCloseButton>
	<Command.Input placeholder={m.command_search()} />
	<Command.List>
		<Command.Empty>{m.command_empty()}</Command.Empty>
		<Command.Item value="close" keywords={[m.command_close()]} onSelect={() => (open = false)}>
			{m.command_close()}
		</Command.Item>
	</Command.List>
</Command.Dialog>

<script lang="ts">
	import * as Command from "@xurxomf/xvelte/components/command";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	let loading = $state(false);
</script>

<div class="space-y-3">
	<Button.Root variant="outline" aria-pressed={loading} onclick={() => (loading = !loading)}>
		{m.docs_simulate_loading()}
	</Button.Root>
	<Command.Root label={m.command_workspace()} class="max-w-sm">
		<Command.Input placeholder={m.command_search()} />
		<Command.List aria-busy={loading}>
			{#if loading}
				<Command.Loading>{m.command_loading_label()}</Command.Loading>
			{:else}
				<Command.Empty>{m.command_empty()}</Command.Empty>
				<Command.LinkItem value="api" keywords={[m.docs_api_reference()]} href="#api">
					{m.docs_api_reference()}
				</Command.LinkItem>
			{/if}
		</Command.List>
	</Command.Root>
</div>

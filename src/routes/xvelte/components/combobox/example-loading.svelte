<script lang="ts">
	import * as Combobox from "@xurxomf/xvelte/components/combobox";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	let loading = $state(false);
	let framework = $state("");
</script>

<div class="max-w-64 space-y-3">
	<Button.Root variant="outline" aria-pressed={loading} onclick={() => (loading = !loading)}>
		{m.docs_simulate_loading()}
	</Button.Root>
	<Combobox.Root bind:value={framework}>
		<Combobox.Trigger>{framework || m.combobox_pick_framework()}</Combobox.Trigger>
		<Combobox.Content commandProps={{ label: m.combobox_search_framework() }}>
			<Combobox.Input placeholder={m.combobox_search_framework()} />
			<Combobox.List aria-busy={loading}>
				{#if loading}
					<Combobox.Loading>{m.combobox_loading_label()}</Combobox.Loading>
				{:else}
					<Combobox.Empty>{m.combobox_empty()}</Combobox.Empty>
					<Combobox.Item value="SvelteKit">SvelteKit</Combobox.Item>
				{/if}
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</div>

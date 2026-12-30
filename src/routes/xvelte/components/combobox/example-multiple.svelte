<script lang="ts">
	import * as Combobox from "@xurxomf/xvelte/components/combobox";
	import { m } from "#lib/paraglide/messages.js";

	let selected = $state<string[]>([]);
</script>

<div class="max-w-64">
	<Combobox.Root type="multiple" bind:value={selected}>
		<Combobox.Trigger>{selected.join(", ") || m.combobox_pick_tags()}</Combobox.Trigger>
		<Combobox.Content commandProps={{ label: m.combobox_search_tags() }}>
			<Combobox.Input placeholder={m.combobox_search_tags()} />
			<Combobox.List>
				<Combobox.Empty>{m.combobox_empty()}</Combobox.Empty>
				<Combobox.Item value="Svelte">Svelte</Combobox.Item>
				<Combobox.Item value="CSS">CSS</Combobox.Item>
				<Combobox.Item value="HTML">HTML</Combobox.Item>
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</div>

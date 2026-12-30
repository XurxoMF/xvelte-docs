<script lang="ts">
	import * as Combobox from "@xurxomf/xvelte/components/combobox";
	import { m } from "#lib/paraglide/messages.js";

	let framework = $state("");
</script>

<div class="max-w-64">
	<Combobox.Root bind:value={framework}>
		<Combobox.Trigger>{framework || m.combobox_pick_framework()}</Combobox.Trigger>
		<Combobox.Content commandProps={{ label: m.combobox_search_framework() }}>
			<Combobox.Input placeholder={m.combobox_search_framework()} />
			<Combobox.List>
				<Combobox.Empty>{m.combobox_empty()}</Combobox.Empty>
				<Combobox.Group value="frameworks">
					{#snippet heading()}
						<Combobox.GroupHeading>{m.combobox_frameworks()}</Combobox.GroupHeading>
					{/snippet}
					<Combobox.Item value="SvelteKit">SvelteKit</Combobox.Item>
					<Combobox.Item value="Astro">Astro</Combobox.Item>
				</Combobox.Group>
				<Combobox.Separator />
				<Combobox.Group value="other">
					{#snippet heading()}
						<Combobox.GroupHeading>{m.combobox_other()}</Combobox.GroupHeading>
					{/snippet}
					<Combobox.Item value="JavaScript">JavaScript</Combobox.Item>
				</Combobox.Group>
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</div>

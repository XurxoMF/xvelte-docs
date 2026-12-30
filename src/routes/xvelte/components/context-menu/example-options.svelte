<script lang="ts">
	import * as ContextMenu from "@xurxomf/xvelte/components/context-menu";
	import { m } from "#lib/paraglide/messages.js";

	let details = $state(["extensions"]);
	let sort = $state("name");
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger tabindex={0} class="grid min-h-24 max-w-sm place-items-center">
		{m.context_menu_right_click()}
	</ContextMenu.Trigger>
	<ContextMenu.Content>
		<ContextMenu.CheckboxGroup bind:value={details}>
			<ContextMenu.GroupHeading>{m.context_menu_file_details()}</ContextMenu.GroupHeading>
			<ContextMenu.CheckboxItem value="extensions" closeOnSelect={false}>{m.context_menu_extensions()}</ContextMenu.CheckboxItem>
			<ContextMenu.CheckboxItem value="hidden" closeOnSelect={false}>{m.context_menu_hidden()}</ContextMenu.CheckboxItem>
		</ContextMenu.CheckboxGroup>
		<ContextMenu.Separator />
		<ContextMenu.RadioGroup bind:value={sort}>
			<ContextMenu.GroupHeading>{m.context_menu_sort()}</ContextMenu.GroupHeading>
			<ContextMenu.RadioItem value="name">{m.context_menu_name()}</ContextMenu.RadioItem>
			<ContextMenu.RadioItem value="size">{m.context_menu_size()}</ContextMenu.RadioItem>
		</ContextMenu.RadioGroup>
	</ContextMenu.Content>
</ContextMenu.Root>

<script lang="ts">
	import * as DropdownMenu from "@xurxomf/xvelte/components/dropdown-menu";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	let details = $state(["extensions"]);
	let sort = $state("name");
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.dropdown_menu_view()}</Button.Root>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content>
		<DropdownMenu.CheckboxGroup bind:value={details}>
			<DropdownMenu.GroupHeading>{m.context_menu_file_details()}</DropdownMenu.GroupHeading>
			<DropdownMenu.CheckboxItem value="extensions" closeOnSelect={false}>{m.context_menu_extensions()}</DropdownMenu.CheckboxItem>
			<DropdownMenu.CheckboxItem value="hidden" closeOnSelect={false}>{m.context_menu_hidden()}</DropdownMenu.CheckboxItem>
		</DropdownMenu.CheckboxGroup>
		<DropdownMenu.Separator />
		<DropdownMenu.RadioGroup bind:value={sort}>
			<DropdownMenu.GroupHeading>{m.context_menu_sort()}</DropdownMenu.GroupHeading>
			<DropdownMenu.RadioItem value="name">{m.context_menu_name()}</DropdownMenu.RadioItem>
			<DropdownMenu.RadioItem value="size">{m.context_menu_size()}</DropdownMenu.RadioItem>
		</DropdownMenu.RadioGroup>
	</DropdownMenu.Content>
</DropdownMenu.Root>

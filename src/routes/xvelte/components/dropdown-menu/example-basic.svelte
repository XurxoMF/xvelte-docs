<script lang="ts">
	import * as DropdownMenu from "@xurxomf/xvelte/components/dropdown-menu";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	let result = $state("");
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.dropdown_menu_actions()}</Button.Root>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end">
		<DropdownMenu.Label>report.pdf</DropdownMenu.Label>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.GroupHeading>{m.context_menu_file_actions()}</DropdownMenu.GroupHeading>
			<DropdownMenu.Item onSelect={() => (result = m.context_menu_details_selected())}>
				{m.context_menu_details()}
				<DropdownMenu.Shortcut>Enter</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Item onSelect={() => (result = m.context_menu_print_selected())}>
				{m.context_menu_print()}
			</DropdownMenu.Item>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
<Typography.P role="status">{result}</Typography.P>

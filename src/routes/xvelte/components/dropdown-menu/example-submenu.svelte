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
			<Button.Root {...props}>{m.dropdown_menu_organize()}</Button.Root>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content>
		<DropdownMenu.Sub>
			<DropdownMenu.SubTrigger>{m.context_menu_move()}</DropdownMenu.SubTrigger>
			<DropdownMenu.Portal>
				<DropdownMenu.SubContent>
					<DropdownMenu.Item onSelect={() => (result = m.context_menu_moved_archive())}>
						{m.context_menu_archive()}
					</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => (result = m.context_menu_moved_shared())}>
						{m.context_menu_shared()}
					</DropdownMenu.Item>
				</DropdownMenu.SubContent>
			</DropdownMenu.Portal>
		</DropdownMenu.Sub>
	</DropdownMenu.Content>
</DropdownMenu.Root>
<Typography.P role="status">{result}</Typography.P>

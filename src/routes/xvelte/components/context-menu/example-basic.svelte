<script lang="ts">
	import * as ContextMenu from "@xurxomf/xvelte/components/context-menu";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let result = $state("");
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger tabindex={0} class="grid min-h-24 max-w-sm place-items-center">
		{m.context_menu_right_click()}
	</ContextMenu.Trigger>
	<ContextMenu.Content>
		<ContextMenu.Label>report.pdf</ContextMenu.Label>
		<ContextMenu.Separator />
		<ContextMenu.Group>
			<ContextMenu.GroupHeading>{m.context_menu_file_actions()}</ContextMenu.GroupHeading>
			<ContextMenu.Item onSelect={() => (result = m.context_menu_details_selected())}>
				{m.context_menu_details()}
				<ContextMenu.Shortcut>Enter</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item onSelect={() => (result = m.context_menu_print_selected())}>
				{m.context_menu_print()}
			</ContextMenu.Item>
		</ContextMenu.Group>
	</ContextMenu.Content>
</ContextMenu.Root>
<Typography.P role="status">{result}</Typography.P>

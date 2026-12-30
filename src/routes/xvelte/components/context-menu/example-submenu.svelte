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
		<ContextMenu.Sub>
			<ContextMenu.SubTrigger>{m.context_menu_move()}</ContextMenu.SubTrigger>
			<ContextMenu.Portal>
				<ContextMenu.SubContent>
					<ContextMenu.Item onSelect={() => (result = m.context_menu_moved_archive())}>
						{m.context_menu_archive()}
					</ContextMenu.Item>
					<ContextMenu.Item onSelect={() => (result = m.context_menu_moved_shared())}>
						{m.context_menu_shared()}
					</ContextMenu.Item>
				</ContextMenu.SubContent>
			</ContextMenu.Portal>
		</ContextMenu.Sub>
	</ContextMenu.Content>
</ContextMenu.Root>
<Typography.P role="status">{result}</Typography.P>

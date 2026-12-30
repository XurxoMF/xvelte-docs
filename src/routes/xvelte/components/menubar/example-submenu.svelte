<script lang="ts">
	import * as Menubar from "@xurxomf/xvelte/components/menubar";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let result = $state("");
</script>

<Menubar.Root aria-label={m.menubar_file()}>
	<Menubar.Menu>
		<Menubar.Trigger>{m.menubar_file()}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Sub>
				<Menubar.SubTrigger>{m.context_menu_move()}</Menubar.SubTrigger>
				<Menubar.Portal>
					<Menubar.SubContent>
						<Menubar.Item onSelect={() => (result = m.context_menu_moved_archive())}>
							{m.context_menu_archive()}
						</Menubar.Item>
						<Menubar.Item onSelect={() => (result = m.context_menu_moved_shared())}>
							{m.context_menu_shared()}
						</Menubar.Item>
					</Menubar.SubContent>
				</Menubar.Portal>
			</Menubar.Sub>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
<Typography.P role="status">{result}</Typography.P>

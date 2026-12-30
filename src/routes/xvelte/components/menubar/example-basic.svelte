<script lang="ts">
	import * as Menubar from "@xurxomf/xvelte/components/menubar";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let result = $state("");
</script>

<Menubar.Root aria-label={m.menubar_document_actions()}>
	<Menubar.Menu value="file">
		<Menubar.Trigger>{m.menubar_file()}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Label>report.pdf</Menubar.Label>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.GroupHeading>{m.context_menu_file_actions()}</Menubar.GroupHeading>
				<Menubar.Item onSelect={() => (result = m.context_menu_details_selected())}>
					{m.context_menu_details()}
					<Menubar.Shortcut>Enter</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item onSelect={() => (result = m.context_menu_print_selected())}>{m.context_menu_print()}</Menubar.Item>
			</Menubar.Group>
		</Menubar.Content>
	</Menubar.Menu>

	<Menubar.Menu value="edit">
		<Menubar.Trigger>{m.menubar_edit()}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Item onSelect={() => (result = m.menubar_rename_selected())}>{m.menubar_rename()}</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
<Typography.P class="mt-2" role="status">{result}</Typography.P>

<script lang="ts">
	import * as Menubar from "@xurxomf/xvelte/components/menubar";
	import { m } from "#lib/paraglide/messages.js";

	let details = $state(["extensions"]);
	let sort = $state("name");
</script>

<Menubar.Root aria-label={m.menubar_view()}>
	<Menubar.Menu>
		<Menubar.Trigger>{m.menubar_view()}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.CheckboxGroup bind:value={details}>
				<Menubar.GroupHeading>{m.context_menu_file_details()}</Menubar.GroupHeading>
				<Menubar.CheckboxItem value="extensions" closeOnSelect={false}>{m.context_menu_extensions()}</Menubar.CheckboxItem>
				<Menubar.CheckboxItem value="hidden" closeOnSelect={false}>{m.context_menu_hidden()}</Menubar.CheckboxItem>
			</Menubar.CheckboxGroup>
			<Menubar.Separator />
			<Menubar.RadioGroup bind:value={sort}>
				<Menubar.GroupHeading>{m.context_menu_sort()}</Menubar.GroupHeading>
				<Menubar.RadioItem value="name">{m.context_menu_name()}</Menubar.RadioItem>
				<Menubar.RadioItem value="size">{m.context_menu_size()}</Menubar.RadioItem>
			</Menubar.RadioGroup>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>

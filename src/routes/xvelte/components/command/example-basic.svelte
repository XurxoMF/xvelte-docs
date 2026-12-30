<script lang="ts">
	import * as Command from "@xurxomf/xvelte/components/command";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let result = $state("");
</script>

<Command.Root label={m.command_workspace()} class="max-w-sm">
	<Command.Input placeholder={m.command_search()} />
	<Command.List>
		<Command.Empty>{m.command_empty()}</Command.Empty>
		<Command.Group value="actions">
			{#snippet heading()}
				<Command.GroupHeading>{m.command_actions()}</Command.GroupHeading>
			{/snippet}
			<Command.Item
				value="new-draft"
				keywords={[m.command_new_draft()]}
				onSelect={() => (result = m.command_draft_created())}
			>
				{m.command_new_draft()}
				<Command.Shortcut>Enter</Command.Shortcut>
			</Command.Item>
		</Command.Group>
		<Command.Separator />
		<Command.Group value="navigation">
			{#snippet heading()}
				<Command.GroupHeading>{m.command_navigation()}</Command.GroupHeading>
			{/snippet}
			<Command.LinkItem value="api" keywords={[m.docs_api_reference()]} href="#api">
				{m.docs_api_reference()}
			</Command.LinkItem>
		</Command.Group>
	</Command.List>
</Command.Root>
<Typography.P class="mt-2" role="status">{result}</Typography.P>

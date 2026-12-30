<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Item from "@xurxomf/xvelte/components/item";
	import { FileIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";

	let pinned = $state(false);
</script>

<Item.Root variant="outline">
	<Item.Media variant="icon">
		<FileIcon aria-hidden="true" />
	</Item.Media>
	<Item.Content>
		<Item.Title>{m.item_report()}</Item.Title>
		<Item.Description>{m.item_report_detail()}</Item.Description>
	</Item.Content>
	<Item.Actions>
		<Button.Root size="sm" variant={pinned ? "secondary" : "outline"} aria-pressed={pinned} onclick={() => (pinned = !pinned)}>
			{m.item_pin()}
		</Button.Root>
	</Item.Actions>
</Item.Root>

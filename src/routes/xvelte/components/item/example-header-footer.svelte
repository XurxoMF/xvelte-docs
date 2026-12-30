<script lang="ts">
	import * as Badge from "@xurxomf/xvelte/components/badge";
	import * as Item from "@xurxomf/xvelte/components/item";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Item.Root variant="muted" size="xs">
	<Item.Header>
		<Typography.P>{m.item_attachment()}</Typography.P>
		<Badge.Root variant="secondary">WebP</Badge.Root>
	</Item.Header>
	<Item.Media variant="image">
		<img src="/samples/pattern.webp" alt="" />
	</Item.Media>
	<Item.Content>
		<Item.Title>{m.item_pattern()}</Item.Title>
		<Item.Description>{m.item_pattern_detail()}</Item.Description>
	</Item.Content>
	<Item.Footer>
		<Typography.Link href="/samples/pattern.webp" download="pattern.webp">{m.item_download()}</Typography.Link>
	</Item.Footer>
</Item.Root>

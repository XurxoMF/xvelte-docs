<script lang="ts">
	import * as Item from "@xurxomf/xvelte/components/item";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Item.Group>
	<div role="listitem">
		<Item.Root size="sm">
			{#snippet child({ props })}
				<Typography.Link {...props} href="https://xvelte.xurxomf.com">
					<Item.Content>
						<Item.Title>Xvelte</Item.Title>
						<Item.Description>{m.item_xvelte_docs()}</Item.Description>
					</Item.Content>
				</Typography.Link>
			{/snippet}
		</Item.Root>
	</div>
	<Item.Separator decorative />
	<div role="listitem">
		<Item.Root size="sm">
			{#snippet child({ props })}
				<Typography.Link {...props} href="https://svelte.dev/docs/kit">
					<Item.Content>
						<Item.Title>SvelteKit</Item.Title>
						<Item.Description>{m.item_sveltekit_docs()}</Item.Description>
					</Item.Content>
				</Typography.Link>
			{/snippet}
		</Item.Root>
	</div>
</Item.Group>

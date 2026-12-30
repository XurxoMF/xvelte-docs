<script lang="ts">
	import * as Marker from "@xurxomf/xvelte/components/marker";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { FileIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Marker.Root variant="border">
	{#snippet child({ props })}
		<Typography.Link {...props} href="https://xvelte.xurxomf.com">
			<Marker.Icon><FileIcon /></Marker.Icon>
			<Marker.Content>{m.marker_docs()}</Marker.Content>
		</Typography.Link>
	{/snippet}
</Marker.Root>

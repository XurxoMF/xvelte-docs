<script lang="ts">
	import * as Marker from "@xurxomf/xvelte/components/marker";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Marker.Root variant="separator">
	<Marker.Content>{m.marker_today()}</Marker.Content>
</Marker.Root>

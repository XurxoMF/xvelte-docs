<script lang="ts">
	import * as Marker from "@xurxomf/xvelte/components/marker";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Marker.Root>
	<Marker.Content>{m.marker_updated()}</Marker.Content>
</Marker.Root>

<script lang="ts">
	import * as Canvas from "@xurxomf/xvelte/components/canvas";
	import * as Card from "@xurxomf/xvelte/components/card";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Canvas.Root grid="lines" snap={24} class="h-64">
	<Canvas.Node x={48} y={48}>
		<Card.Root>
			<Card.Content>{m.canvas_drag_node()}</Card.Content>
		</Card.Root>
	</Canvas.Node>
	<Canvas.Controls />
	<Canvas.Minimap width={96} height={72} />
</Canvas.Root>

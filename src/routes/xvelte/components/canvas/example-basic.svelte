<script lang="ts">
	import * as Canvas from "@xurxomf/xvelte/components/canvas";
	import * as Card from "@xurxomf/xvelte/components/card";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Canvas.Root class="h-52">
	<Canvas.Node x={32} y={40}>
		<Card.Root>
			<Card.Content>{m.canvas_drag_node()}</Card.Content>
		</Card.Root>
	</Canvas.Node>
</Canvas.Root>

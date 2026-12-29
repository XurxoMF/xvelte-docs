<script lang="ts">
	import * as Canvas from "@xurxomf/xvelte/components/canvas";
	import * as Card from "@xurxomf/xvelte/components/card";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Canvas.Root class="h-56">
	<Canvas.Edge fromNode="source" toNode="target" />
	<Canvas.Node id="source" x={16} y={24}>
		<Card.Root>
			<Card.Content>{m.canvas_source()}</Card.Content>
		</Card.Root>
	</Canvas.Node>
	<Canvas.Node id="target" x={144} y={120}>
		<Card.Root>
			<Card.Content>{m.canvas_target()}</Card.Content>
		</Card.Root>
	</Canvas.Node>
</Canvas.Root>

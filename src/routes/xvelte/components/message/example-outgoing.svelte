<script lang="ts">
	import * as Bubble from "@xurxomf/xvelte/components/bubble";
	import * as Message from "@xurxomf/xvelte/components/message";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Message.Root align="end">
	<Message.Content>
		<Bubble.Root>
			<Bubble.Content>{m.message_review()}</Bubble.Content>
		</Bubble.Root>
		<Message.Footer>{m.message_delivered()}</Message.Footer>
	</Message.Content>
</Message.Root>

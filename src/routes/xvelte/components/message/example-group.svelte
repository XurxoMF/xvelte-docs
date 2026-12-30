<script lang="ts">
	import * as Bubble from "@xurxomf/xvelte/components/bubble";
	import * as Message from "@xurxomf/xvelte/components/message";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Message.Group>
	<Message.Root>
		<Message.Content>
			<Message.Header>Ada</Message.Header>
			<Bubble.Root variant="muted">
				<Bubble.Content>{m.message_notes_ready()}</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
	<Message.Root>
		<Message.Content>
			<Bubble.Root variant="muted">
				<Bubble.Content>{m.message_link_coming()}</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
</Message.Group>

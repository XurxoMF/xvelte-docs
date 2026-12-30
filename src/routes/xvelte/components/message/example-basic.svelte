<script lang="ts">
	import * as Avatar from "@xurxomf/xvelte/components/avatar";
	import * as Bubble from "@xurxomf/xvelte/components/bubble";
	import * as Message from "@xurxomf/xvelte/components/message";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Message.Root>
	<Message.Avatar>
		<Avatar.Root aria-hidden="true">
			<Avatar.Fallback>AM</Avatar.Fallback>
		</Avatar.Root>
	</Message.Avatar>
	<Message.Content>
		<Message.Header>Ada</Message.Header>
		<Bubble.Root variant="muted">
			<Bubble.Content>{m.message_notes_ready()}</Bubble.Content>
		</Bubble.Root>
	</Message.Content>
</Message.Root>

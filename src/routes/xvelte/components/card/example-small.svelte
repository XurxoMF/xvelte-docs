<script lang="ts">
	import * as Card from "@xurxomf/xvelte/components/card";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Card.Root size="sm" class="max-w-sm">
	<Card.Header>
		<Card.Title>{m.card_storage()}</Card.Title>
		<Card.Description>{m.card_storage_detail()}</Card.Description>
	</Card.Header>
	<Card.Content>{m.card_storage_usage()}</Card.Content>
</Card.Root>

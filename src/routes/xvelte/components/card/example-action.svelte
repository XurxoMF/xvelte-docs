<script lang="ts">
	import * as Card from "@xurxomf/xvelte/components/card";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let enabled = $state(true);
</script>

<Card.Root class="max-w-md">
	<Card.Header>
		<Card.Title>{m.card_notifications()}</Card.Title>
		<Card.Description>{m.card_notifications_detail()}</Card.Description>
		<Card.Action>
			<Button.Root size="sm" variant="outline" aria-pressed={enabled} onclick={() => (enabled = !enabled)}>
				{m.card_email()}
			</Button.Root>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Typography.P role="status">{enabled ? m.card_email_on() : m.card_email_off()}</Typography.P>
	</Card.Content>
</Card.Root>

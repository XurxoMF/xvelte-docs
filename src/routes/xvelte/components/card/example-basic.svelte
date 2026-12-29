<script lang="ts">
	import * as Card from "@xurxomf/xvelte/components/card";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Card.Root class="max-w-sm">
	<Card.Header>
		<Card.Title>{m.card_team_plan()}</Card.Title>
		<Card.Description>{m.card_team_plan_detail()}</Card.Description>
	</Card.Header>
	<Card.Content>{m.card_team_plan_capacity()}</Card.Content>
	<Card.Footer>{m.card_team_plan_status()}</Card.Footer>
</Card.Root>

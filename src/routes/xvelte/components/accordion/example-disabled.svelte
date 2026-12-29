<script lang="ts">
	import * as Accordion from "@xurxomf/xvelte/components/accordion";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Accordion.Root type="single">
	<Accordion.Item value="shipping">
		<Accordion.Trigger level={4}>{m.accordion_shipping()}</Accordion.Trigger>
		<Accordion.Content>{m.accordion_shipping_detail()}</Accordion.Content>
	</Accordion.Item>

	<Accordion.Item value="express" disabled>
		<Accordion.Trigger level={4}>{m.accordion_express()}</Accordion.Trigger>
		<Accordion.Content>{m.accordion_express_detail()}</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>

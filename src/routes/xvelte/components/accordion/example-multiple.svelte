<script lang="ts">
	import * as Accordion from "@xurxomf/xvelte/components/accordion";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Accordion.Root type="multiple" value={["shipping", "returns"]}>
	<Accordion.Item value="shipping">
		<Accordion.Trigger level={4}>{m.accordion_shipping()}</Accordion.Trigger>
		<Accordion.Content>{m.accordion_shipping_detail()}</Accordion.Content>
	</Accordion.Item>

	<Accordion.Item value="returns">
		<Accordion.Trigger level={4}>{m.accordion_returns()}</Accordion.Trigger>
		<Accordion.Content>{m.accordion_returns_detail()}</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>

<script lang="ts">
	import * as Table from "@xurxomf/xvelte/components/table";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Table.Root>
	<Table.Caption>{m.table_recent_orders()}</Table.Caption>
	<Table.Header>
		<Table.Row>
			<Table.Head scope="col">{m.table_order()}</Table.Head>
			<Table.Head scope="col">{m.table_status()}</Table.Head>
			<Table.Head scope="col" class="text-right">{m.table_amount()}</Table.Head>
		</Table.Row>
	</Table.Header>
	<Table.Body>
		<Table.Row>
			<Table.Head scope="row">#1042</Table.Head>
			<Table.Cell>{m.table_paid()}</Table.Cell>
			<Table.Cell class="text-right">24 €</Table.Cell>
		</Table.Row>
		<Table.Row>
			<Table.Head scope="row">#1043</Table.Head>
			<Table.Cell>{m.table_pending()}</Table.Cell>
			<Table.Cell class="text-right">36 €</Table.Cell>
		</Table.Row>
	</Table.Body>
	<Table.Footer>
		<Table.Row>
			<Table.Head colspan={2} scope="row">{m.table_total()}</Table.Head>
			<Table.Cell class="text-right">60 €</Table.Cell>
		</Table.Row>
	</Table.Footer>
</Table.Root>

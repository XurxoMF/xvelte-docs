<script lang="ts">
	import * as Table from "@xurxomf/xvelte/components/table";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="max-w-64">
	<Table.Root>
		<Table.Caption>{m.table_delivery()}</Table.Caption>
		<Table.Header>
			<Table.Row>
				<Table.Head scope="col">{m.table_destination()}</Table.Head>
				<Table.Head scope="col">{m.table_shipping_method()}</Table.Head>
				<Table.Head scope="col">{m.table_eta()}</Table.Head>
				<Table.Head scope="col">{m.table_carrier()}</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			<Table.Row>
				<Table.Head scope="row">{m.table_warehouse()}</Table.Head>
				<Table.Cell>{m.table_standard()}</Table.Cell>
				<Table.Cell>{m.table_eta_value()}</Table.Cell>
				<Table.Cell>{m.table_carrier_value()}</Table.Cell>
			</Table.Row>
		</Table.Body>
	</Table.Root>
</div>

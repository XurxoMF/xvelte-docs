<script lang="ts">
	import * as Table from "@xurxomf/xvelte/components/table";
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import { m } from "#lib/paraglide/messages.js";

	let selected = $state(false);
</script>

<Table.Root>
	<Table.Caption>{m.table_invoice_selection()}</Table.Caption>
	<Table.Header>
		<Table.Row>
			<Table.Head scope="col">{m.table_invoice()}</Table.Head>
			<Table.Head scope="col">{m.table_select()}</Table.Head>
		</Table.Row>
	</Table.Header>
	<Table.Body>
		<Table.Row data-state={selected ? "selected" : undefined}>
			<Table.Head scope="row">INV-001</Table.Head>
			<Table.Cell>
				<Checkbox.Root bind:checked={selected} aria-label={m.table_select_invoice()} />
			</Table.Cell>
		</Table.Row>
	</Table.Body>
</Table.Root>

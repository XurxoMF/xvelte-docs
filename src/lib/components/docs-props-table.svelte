<script lang="ts">
	import * as Table from "@xurxomf/xvelte/components/table";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let { labelledBy, rows, native }: {
		labelledBy: string;
		rows: { name: string; type: string; fallback: string; description: string }[];
		native?: { element: string; href: string };
	} = $props();
</script>

<Table.Root aria-labelledby={labelledBy}>
	<Table.Header>
		<Table.Row>
			<Table.Head scope="col">{m.docs_prop()}</Table.Head>
			<Table.Head scope="col">{m.docs_type()}</Table.Head>
			<Table.Head scope="col">{m.docs_default()}</Table.Head>
			<Table.Head scope="col">{m.docs_description()}</Table.Head>
		</Table.Row>
	</Table.Header>
	<Table.Body>
		{#each rows as { name, type, fallback, description } (name)}
			<Table.Row>
				<Table.Head scope="row"><Typography.InlineCode>{name}</Typography.InlineCode></Table.Head>
				<Table.Cell><Typography.InlineCode>{type}</Typography.InlineCode></Table.Cell>
				<Table.Cell><Typography.InlineCode>{fallback}</Typography.InlineCode></Table.Cell>
				<Table.Cell>{description}</Table.Cell>
			</Table.Row>
		{/each}
	</Table.Body>
</Table.Root>

{#if native}
	<Typography.P>
		{m.docs_native_attributes({ element: native.element })}
		<Typography.Link href={native.href}>{m.docs_native_attributes_link()}</Typography.Link>
	</Typography.P>
{/if}

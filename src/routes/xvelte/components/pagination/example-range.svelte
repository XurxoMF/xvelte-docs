<script lang="ts">
	import * as Pagination from "@xurxomf/xvelte/components/pagination";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const count = 42;
</script>

<Pagination.Root {count} perPage={5}>
	{#snippet children({ range })}
		<Pagination.Content>
			<Pagination.Item><Pagination.Previous /></Pagination.Item>
			<Pagination.Item>
				<Typography.P role="status">{m.pagination_records()} {range.start}–{range.end} / {count}</Typography.P>
			</Pagination.Item>
			<Pagination.Item><Pagination.Next /></Pagination.Item>
		</Pagination.Content>
	{/snippet}
</Pagination.Root>

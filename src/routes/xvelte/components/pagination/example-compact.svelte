<script lang="ts">
	import * as Pagination from "@xurxomf/xvelte/components/pagination";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Pagination.Root count={100} siblingCount={0} page={5}>
	{#snippet children({ pages, currentPage })}
		<Pagination.Content>
			<Pagination.Item><Pagination.Previous /></Pagination.Item>
			{#each pages as page (page.key)}
				<Pagination.Item>
					{#if page.type === "ellipsis"}
						<Pagination.Ellipsis />
					{:else}
						<Pagination.Link {page} isActive={page.value === currentPage} aria-label={m.pagination_page_label() + " " + page.value} />
					{/if}
				</Pagination.Item>
			{/each}
			<Pagination.Item><Pagination.Next /></Pagination.Item>
		</Pagination.Content>
	{/snippet}
</Pagination.Root>

<script lang="ts">
	import * as TreeView from "@xurxomf/xvelte/components/tree-view";
	import * as StatusDot from "@xurxomf/xvelte/components/status-dot";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let file = $state("");
</script>

<div class="space-y-3">
	<TreeView.Root aria-label={m.tree_view_assets()}>
		<TreeView.Folder name={m.tree_view_images()}>
			{#snippet icon({ open })}
				<span aria-hidden="true">{open ? "−" : "+"}</span>
			{/snippet}
			<TreeView.File name="cover.webp" onclick={() => (file = "cover.webp")}>
				{#snippet icon()}
					<StatusDot.Root variant="info" size="sm" aria-hidden="true" />
				{/snippet}
			</TreeView.File>
		</TreeView.Folder>
	</TreeView.Root>
	{#if file}<Typography.P role="status">{m.tree_view_selected()} {file}</Typography.P>{/if}
</div>

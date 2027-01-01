<script lang="ts">
	import * as TreeView from "@xurxomf/xvelte/components/tree-view";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let open = $state(false);
	let file = $state("");
</script>

<div class="space-y-3">
	<Button.Root variant="outline" aria-expanded={open} onclick={() => (open = !open)}>
		{open ? m.tree_view_collapse() : m.tree_view_expand()}
	</Button.Root>
	<TreeView.Root aria-label={m.tree_view_documents()}>
		<TreeView.Folder name={m.tree_view_drafts()} bind:open>
			<TreeView.File name="draft.md" onclick={() => (file = "draft.md")} />
		</TreeView.Folder>
	</TreeView.Root>
	{#if file}<Typography.P role="status">{m.tree_view_selected()} {file}</Typography.P>{/if}
</div>

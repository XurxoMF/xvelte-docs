<script lang="ts">
	import * as TreeView from "@xurxomf/xvelte/components/tree-view";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let file = $state("+page.svelte");
</script>

<div class="space-y-3">
	<TreeView.Root aria-label={m.tree_view_project()}>
		<TreeView.Folder name="src">
			<TreeView.Folder name="routes">
				<TreeView.File name="+page.svelte" aria-selected={file === "+page.svelte"} onclick={() => (file = "+page.svelte")} />
			</TreeView.Folder>
			<TreeView.File name="app.css" aria-selected={file === "app.css"} onclick={() => (file = "app.css")} />
		</TreeView.Folder>
		<TreeView.File name="package.json" aria-selected={file === "package.json"} onclick={() => (file = "package.json")} />
	</TreeView.Root>
	<Typography.P role="status">{m.tree_view_selected()} {file}</Typography.P>
</div>

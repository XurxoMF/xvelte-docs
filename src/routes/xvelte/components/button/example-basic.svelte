<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let saved = $state(false);
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button.Root onclick={() => (saved = true)} disabled={saved}>{m.button_save_changes()}</Button.Root>
	<Typography.P role="status">{saved ? m.button_changes_saved() : ""}</Typography.P>
</div>

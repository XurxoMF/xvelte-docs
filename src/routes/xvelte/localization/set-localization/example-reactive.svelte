<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as CodeBlock from "@xurxomf/xvelte/components/code-block";
	import { setLocalization } from "@xurxomf/xvelte/localization";
	import { m } from "#lib/paraglide/messages.js";

	let custom = $state(false);

	setLocalization({
		get messages() {
			return custom ? { xvelte_early_swan_copy: () => m.localization_demo_copy() } : undefined;
		}
	});
</script>

<div class="flex items-center gap-2">
	<Button.Root onclick={() => (custom = !custom)} aria-pressed={custom}>
		{m.localization_toggle_message()}
	</Button.Root>
	<CodeBlock.CopyButton value={m.localization_demo_text()} />
</div>

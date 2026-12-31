<script lang="ts">
	import { toast } from "@xurxomf/xvelte/components/sonner";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let archived = $state(false);

	function archive() {
		archived = true;
		toast(m.sonner_archived(), {
			description: m.sonner_archive_detail(),
			duration: 7000,
			action: {
				label: m.sonner_undo(),
				onClick: () => (archived = false),
			},
		});
	}
</script>

<div class="space-y-2">
	<Typography.P>{archived ? m.sonner_archive_location() : m.sonner_inbox_location()}</Typography.P>
	<Button.Root onclick={archive} disabled={archived}>{m.sonner_archive()}</Button.Root>
</div>

<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Progress from "@xurxomf/xvelte/components/progress";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let files = $state(2);
</script>

<div class="space-y-2">
	<Typography.P>{m.progress_files()} {files} / 5</Typography.P>
	<Progress.Root value={files} max={5} aria-label={m.progress_files()} />
	<Button.Root size="sm" variant="outline" disabled={files === 5} onclick={() => (files += 1)}>
		{m.progress_process_file()}
	</Button.Root>
</div>

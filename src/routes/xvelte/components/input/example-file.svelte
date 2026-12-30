<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let files = $state<FileList>();
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.input_choose_file()}</Label.Root>
	<Input.Root {id} type="file" accept=".txt" bind:files />
	<Typography.P role="status">{files?.[0]?.name ?? ""}</Typography.P>
</div>

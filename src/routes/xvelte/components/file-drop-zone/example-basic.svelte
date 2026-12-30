<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as FileDropZone from "@xurxomf/xvelte/components/file-drop-zone";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let input = $state<HTMLInputElement | null>(null);
	let names = $state("");

	async function receiveFiles(files: File[]) {
		names = files.map((file) => file.name).join(", ");
	}
</script>

<FileDropZone.Root bind:ref={input} onUpload={receiveFiles}>
	<FileDropZone.Trigger />
	<Button.Root class="mt-2" variant="outline" onclick={() => input?.click()}>{m.file_drop_zone_browse()}</Button.Root>
	<Typography.P class="mt-2" role="status">{names}</Typography.P>
</FileDropZone.Root>

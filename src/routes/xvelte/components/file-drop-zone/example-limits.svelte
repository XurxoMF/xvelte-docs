<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as FileDropZone from "@xurxomf/xvelte/components/file-drop-zone";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let input = $state<HTMLInputElement | null>(null);
	let accepted = $state("");
	let rejected = $state("");

	async function receiveFiles(files: File[]) {
		accepted = files.map((file) => file.name).join(", ");
	}
</script>

<FileDropZone.Root
	bind:ref={input}
	accept={FileDropZone.ACCEPT_IMAGE}
	maxFileSize={2 * FileDropZone.MEGABYTE}
	onUpload={receiveFiles}
	onFileRejected={({ file }) => (rejected = file.name)}
>
	<FileDropZone.Trigger />
	<Button.Root class="mt-2" variant="outline" onclick={() => input?.click()}>{m.file_drop_zone_browse()}</Button.Root>
	<Typography.P class="mt-2" role="status">
		{#if accepted}{m.file_drop_zone_accepted()} {accepted}{/if}
		{#if rejected}{m.file_drop_zone_rejected()} {rejected}{/if}
	</Typography.P>
</FileDropZone.Root>

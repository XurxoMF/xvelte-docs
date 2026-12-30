<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as FileDropZone from "@xurxomf/xvelte/components/file-drop-zone";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let input = $state<HTMLInputElement | null>(null);
	let capture = $state(false);
	let names = $state("");

	async function receiveFiles(files: File[]) {
		names = files.map((file) => file.name).join(", ");
	}
</script>

<FileDropZone.Root bind:ref={input} onUpload={receiveFiles} capturePaste={capture}>
	<div class="mb-2 flex items-center gap-2">
		<Checkbox.Root {id} bind:checked={capture} />
		<Label.Root for={id}>{m.file_drop_zone_enable_capture()}</Label.Root>
	</div>
	<FileDropZone.DragOverlay disabled={!capture} />
	<Button.Root variant="outline" onclick={() => input?.click()}>{m.file_drop_zone_browse()}</Button.Root>
	<Typography.P class="mt-2" role="status">{names}</Typography.P>
</FileDropZone.Root>

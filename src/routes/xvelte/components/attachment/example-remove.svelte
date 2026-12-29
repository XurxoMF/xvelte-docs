<script lang="ts">
	import * as Attachment from "@xurxomf/xvelte/components/attachment";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { CloseIcon, FileIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";

	let attached = $state(true);
</script>

{#if attached}
	<Attachment.Root>
		<Attachment.Media><FileIcon aria-hidden="true" /></Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>report.pdf</Attachment.Title>
			<Attachment.Description>{m.attachment_file_detail()}</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<Attachment.Action aria-label={m.attachment_remove_file()} onclick={() => (attached = false)}>
				<CloseIcon aria-hidden="true" />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
{:else}
	<Button.Root onclick={() => (attached = true)}>{m.attachment_restore_file()}</Button.Root>
{/if}

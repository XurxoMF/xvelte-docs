<script lang="ts">
	import * as Attachment from "@xurxomf/xvelte/components/attachment";
	import { FileIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Attachment.Root>
	<Attachment.Media><FileIcon aria-hidden="true" /></Attachment.Media>
	<Attachment.Content>
		<Attachment.Title>report.pdf</Attachment.Title>
		<Attachment.Description>{m.attachment_file_detail()}</Attachment.Description>
	</Attachment.Content>
</Attachment.Root>

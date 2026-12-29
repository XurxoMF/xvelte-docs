<script lang="ts">
	import * as Attachment from "@xurxomf/xvelte/components/attachment";
	import * as Spinner from "@xurxomf/xvelte/components/spinner";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Attachment.Root state="uploading" size="sm">
	<Attachment.Media><Spinner.Root aria-hidden="true" /></Attachment.Media>
	<Attachment.Content>
		<Attachment.Title>report.pdf</Attachment.Title>
		<Attachment.Description role="status">{m.attachment_uploading()}</Attachment.Description>
	</Attachment.Content>
</Attachment.Root>

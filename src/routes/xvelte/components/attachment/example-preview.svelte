<script lang="ts">
	import * as Attachment from "@xurxomf/xvelte/components/attachment";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Attachment.Root orientation="vertical">
	<Attachment.Media variant="image">
		<img src="/samples/pattern.webp" alt={m.aspect_ratio_image_alt()} />
	</Attachment.Media>
	<Attachment.Content>
		<Attachment.Title>pattern.webp</Attachment.Title>
	</Attachment.Content>
	<Attachment.Trigger>
		{#snippet child({ props })}
			<a {...props} href="/samples/pattern.webp" download="pattern.webp" aria-label={m.attachment_download()}></a>
		{/snippet}
	</Attachment.Trigger>
</Attachment.Root>

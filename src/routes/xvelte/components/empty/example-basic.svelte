<script lang="ts">
	import * as Empty from "@xurxomf/xvelte/components/empty";
	import { FolderIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Empty.Root>
	<Empty.Header>
		<Empty.Media variant="icon">
			<FolderIcon aria-hidden="true" />
		</Empty.Media>
		<Empty.Title>{m.empty_files_title()}</Empty.Title>
		<Empty.Description>{m.empty_files_detail()}</Empty.Description>
	</Empty.Header>
</Empty.Root>

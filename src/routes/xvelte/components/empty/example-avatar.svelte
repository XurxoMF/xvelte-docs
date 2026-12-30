<script lang="ts">
	import * as Avatar from "@xurxomf/xvelte/components/avatar";
	import * as Empty from "@xurxomf/xvelte/components/empty";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Empty.Root>
	<Empty.Header>
		<Empty.Media>
			<Avatar.Root aria-hidden="true">
				<Avatar.Fallback>AM</Avatar.Fallback>
			</Avatar.Root>
		</Empty.Media>
		<Empty.Title>{m.empty_messages_title()}</Empty.Title>
		<Empty.Description>{m.empty_messages_detail()}</Empty.Description>
	</Empty.Header>
</Empty.Root>

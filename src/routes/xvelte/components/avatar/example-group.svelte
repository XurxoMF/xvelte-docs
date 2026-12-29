<script lang="ts">
	import * as Avatar from "@xurxomf/xvelte/components/avatar";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Avatar.Group role="group" aria-label={m.avatar_members()}>
	<Avatar.Root role="img" aria-label="Ana Costa">
		<Avatar.Fallback>AC</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root role="img" aria-label="Noa Castro">
		<Avatar.Fallback>NC</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.GroupCount role="img" aria-label={m.avatar_more_members()}>+2</Avatar.GroupCount>
</Avatar.Group>

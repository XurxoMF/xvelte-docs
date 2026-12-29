<script lang="ts">
	import * as Avatar from "@xurxomf/xvelte/components/avatar";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="flex items-center gap-3">
	<Avatar.Root size="sm" role="img" aria-label="Ana Costa">
		<Avatar.Fallback>AC</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root role="img" aria-label="Noa Castro">
		<Avatar.Fallback>NC</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root size="lg" role="img" aria-label={m.avatar_member_online()}>
		<Avatar.Fallback>IR</Avatar.Fallback>
		<Avatar.Badge aria-hidden="true" />
	</Avatar.Root>
</div>

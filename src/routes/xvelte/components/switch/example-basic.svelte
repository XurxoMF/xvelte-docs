<script lang="ts">
	import * as Switch from "@xurxomf/xvelte/components/switch";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="flex items-center gap-3">
	<Switch.Root {id} />
	<Label.Root for={id}>{m.switch_notifications()}</Label.Root>
</div>

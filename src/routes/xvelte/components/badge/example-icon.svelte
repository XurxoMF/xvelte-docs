<script lang="ts">
	import * as Badge from "@xurxomf/xvelte/components/badge";
	import { SelectionIndicatorIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Badge.Root variant="success">
	<SelectionIndicatorIcon data-icon="inline-start" aria-hidden="true" />
	{m.badge_verified()}
</Badge.Root>

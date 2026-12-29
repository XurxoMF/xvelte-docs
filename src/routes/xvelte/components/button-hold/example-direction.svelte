<script lang="ts">
	import * as ButtonHold from "@xurxomf/xvelte/components/button-hold";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let count = $state(0);
</script>

<div class="flex flex-wrap items-center gap-3">
	<ButtonHold.Root duration={1500} from="left" onComplete={() => (count += 1)}>
		{m.button_hold_left()}
	</ButtonHold.Root>
	<Typography.P role="status">{m.button_hold_count()} {count}</Typography.P>
</div>

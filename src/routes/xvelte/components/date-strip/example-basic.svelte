<script lang="ts">
	import * as DateStrip from "@xurxomf/xvelte/components/date-strip";
	import type { DateValue } from "@internationalized/date";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let selected = $state<DateValue>();
</script>

<DateStrip.Root daysToShow={4} bind:value={selected} class="w-fit">
	{#snippet children({ date })}
		<DateStrip.Item {date} />
	{/snippet}
</DateStrip.Root>
<Typography.P class="mt-2" role="status">{m.date_strip_selected()} {selected?.toString() ?? "—"}</Typography.P>

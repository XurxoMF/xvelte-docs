<script lang="ts">
	import * as CalendarRange from "@xurxomf/xvelte/components/calendar-range";
	import { CalendarDate } from "@internationalized/date";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let value = $state<CalendarRange.RootProps["value"]>({
		start: new CalendarDate(2027, 5, 12),
		end: new CalendarDate(2027, 5, 16)
	});
</script>

<CalendarRange.Root bind:value calendarLabel={m.calendar_range_travel()} />
<Typography.P class="mt-2" role="status">
	{m.calendar_range_start()} {value?.start?.toString() ?? "—"}
	· {m.calendar_range_end()} {value?.end?.toString() ?? "—"}
</Typography.P>

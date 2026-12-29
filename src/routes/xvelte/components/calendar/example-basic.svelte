<script lang="ts">
	import * as Calendar from "@xurxomf/xvelte/components/calendar";
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let value = $state<DateValue | undefined>(new CalendarDate(2027, 5, 12));
</script>

<Calendar.Root type="single" bind:value calendarLabel={m.calendar_pick_date()} />
<Typography.P class="mt-2" role="status">{m.calendar_selected()} {value?.toString() ?? "—"}</Typography.P>

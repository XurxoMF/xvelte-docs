<script lang="ts">
	import * as CalendarRange from "@xurxomf/xvelte/components/calendar-range";
	import { CalendarDate } from "@internationalized/date";
	import { m } from "#lib/paraglide/messages.js";
</script>

<CalendarRange.Root
	placeholder={new CalendarDate(2027, 5, 1)}
	minValue={new CalendarDate(2027, 5, 1)}
	maxValue={new CalendarDate(2027, 5, 31)}
	minDays={3}
	maxDays={7}
	calendarLabel={m.calendar_range_travel()}
/>

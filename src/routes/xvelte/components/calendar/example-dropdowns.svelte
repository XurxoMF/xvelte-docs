<script lang="ts">
	import * as Calendar from "@xurxomf/xvelte/components/calendar";
	import { CalendarDate } from "@internationalized/date";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Calendar.Root
	type="single"
	placeholder={new CalendarDate(2027, 5, 1)}
	captionLayout="dropdown"
	years={[2026, 2027, 2028]}
	calendarLabel={m.calendar_pick_date()}
/>

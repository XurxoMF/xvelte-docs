<script lang="ts">
	import * as Calendar from "@xurxomf/xvelte/components/calendar";
	import { CalendarDate } from "@internationalized/date";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Calendar.Root
	type="multiple"
	placeholder={new CalendarDate(2027, 5, 1)}
	maxDays={3}
	isDateDisabled={(date) => date.day === 15}
	calendarLabel={m.calendar_pick_multiple()}
/>

<script lang="ts">
	import * as DateStrip from "@xurxomf/xvelte/components/date-strip";
	import { getLocalTimeZone, type DateValue } from "@internationalized/date";

	function isWednesday(date: DateValue) {
		return date.toDate(getLocalTimeZone()).getDay() === 3;
	}
</script>

<DateStrip.Root daysToShow={4} isDateDisabled={isWednesday} class="w-fit">
	{#snippet children({ date })}
		<DateStrip.Item {date} />
	{/snippet}
</DateStrip.Root>

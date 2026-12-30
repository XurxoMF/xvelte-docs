<script lang="ts">
	import * as DateStrip from "@xurxomf/xvelte/components/date-strip";
</script>

<DateStrip.Root daysToShow={3} class="w-fit">
	{#snippet children({ date })}
		<DateStrip.Item {date} />
	{/snippet}
</DateStrip.Root>

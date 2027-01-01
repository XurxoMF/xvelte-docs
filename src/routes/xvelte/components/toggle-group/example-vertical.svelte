<script lang="ts">
	import * as ToggleGroup from "@xurxomf/xvelte/components/toggle-group";
	import { m } from "#lib/paraglide/messages.js";
</script>

<ToggleGroup.Root type="single" orientation="vertical" variant="outline" value="week" aria-label={m.toggle_group_period()}>
	<ToggleGroup.Item value="week">{m.toggle_group_week()}</ToggleGroup.Item>
	<ToggleGroup.Item value="month" disabled>{m.toggle_group_month()}</ToggleGroup.Item>
	<ToggleGroup.Item value="year">{m.toggle_group_year()}</ToggleGroup.Item>
</ToggleGroup.Root>

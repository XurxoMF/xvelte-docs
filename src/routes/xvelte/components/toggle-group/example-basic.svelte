<script lang="ts">
	import * as ToggleGroup from "@xurxomf/xvelte/components/toggle-group";
	import { m } from "#lib/paraglide/messages.js";
</script>

<ToggleGroup.Root type="single" value="list" variant="outline" aria-label={m.toggle_group_view()}>
	<ToggleGroup.Item value="list">{m.toggle_group_list()}</ToggleGroup.Item>
	<ToggleGroup.Item value="grid">{m.toggle_group_grid()}</ToggleGroup.Item>
</ToggleGroup.Root>

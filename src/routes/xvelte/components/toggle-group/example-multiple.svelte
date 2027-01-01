<script lang="ts">
	import * as ToggleGroup from "@xurxomf/xvelte/components/toggle-group";
	import { m } from "#lib/paraglide/messages.js";
</script>

<ToggleGroup.Root type="multiple" value={["bold"]} spacing={2} variant="outline" aria-label={m.toggle_group_formatting()}>
	<ToggleGroup.Item value="bold">{m.toggle_group_bold()}</ToggleGroup.Item>
	<ToggleGroup.Item value="italic">{m.toggle_group_italic()}</ToggleGroup.Item>
	<ToggleGroup.Item value="underline">{m.toggle_group_underline()}</ToggleGroup.Item>
</ToggleGroup.Root>

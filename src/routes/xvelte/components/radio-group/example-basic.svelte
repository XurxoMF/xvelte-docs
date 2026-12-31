<script lang="ts">
	import * as RadioGroup from "@xurxomf/xvelte/components/radio-group";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="space-y-2">
	<Typography.P {id}>{m.radio_group_density()}</Typography.P>
	<RadioGroup.Root value="comfortable" aria-labelledby={id}>
		<div class="flex items-center gap-2">
			<RadioGroup.Item id={id + "-comfortable"} value="comfortable" />
			<Label.Root for={id + "-comfortable"}>{m.radio_group_comfortable()}</Label.Root>
		</div>
		<div class="flex items-center gap-2">
			<RadioGroup.Item id={id + "-compact"} value="compact" />
			<Label.Root for={id + "-compact"}>{m.radio_group_compact()}</Label.Root>
		</div>
	</RadioGroup.Root>
</div>

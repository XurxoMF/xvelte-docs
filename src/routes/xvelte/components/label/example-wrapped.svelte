<script lang="ts">
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Label.Root>
	<Checkbox.Root />
	{m.checkbox_updates()}
</Label.Root>

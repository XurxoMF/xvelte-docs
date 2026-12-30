<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Kbd from "@xurxomf/xvelte/components/kbd";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let done = $state(false);
</script>

<Button.Root variant="outline" onclick={() => (done = true)}>
	{m.kbd_mark_done()}
	<Kbd.Key aria-hidden="true">Enter</Kbd.Key>
</Button.Root>
<Typography.P class="mt-2" role="status">{done ? m.dialog_done() : ""}</Typography.P>

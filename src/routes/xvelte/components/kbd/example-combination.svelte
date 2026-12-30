<script lang="ts">
	import * as Kbd from "@xurxomf/xvelte/components/kbd";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Typography.P>
	{m.kbd_copy_text()}
	<Kbd.Group>
		<Kbd.Key>Ctrl</Kbd.Key>
		+
		<Kbd.Key>C</Kbd.Key>
	</Kbd.Group>
</Typography.P>

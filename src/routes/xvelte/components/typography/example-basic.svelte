<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Typography.Prose>
	<Typography.H1>{m.typography_guide()}</Typography.H1>
	<Typography.Leading>{m.typography_guide_intro()}</Typography.Leading>
	<Typography.P>{m.typography_guide_body()}</Typography.P>
</Typography.Prose>

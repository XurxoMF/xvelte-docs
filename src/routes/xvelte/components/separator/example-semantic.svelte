<script lang="ts">
	import * as Separator from "@xurxomf/xvelte/components/separator";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="space-y-3">
	<Typography.P>{m.separator_story_intro()}</Typography.P>
	<Separator.Root decorative={false} />
	<Typography.P>{m.separator_story_next()}</Typography.P>
</div>

<script lang="ts">
	import * as Separator from "@xurxomf/xvelte/components/separator";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="flex h-6 items-center gap-3">
	<Typography.P>{m.separator_articles()}</Typography.P>
	<Separator.Root orientation="vertical" decorative />
	<Typography.P>{m.separator_guides()}</Typography.P>
	<Separator.Root orientation="vertical" decorative />
	<Typography.P>{m.separator_examples()}</Typography.P>
</div>

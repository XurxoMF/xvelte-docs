<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Typography.Prose>
	<Typography.Blockquote>{m.typography_quote()}</Typography.Blockquote>
	<Typography.P>
		{m.typography_open_file()} <Typography.InlineCode>+page.svelte</Typography.InlineCode>.
		<Typography.Link href="https://svelte.dev/">{m.typography_learn_svelte()}</Typography.Link>
	</Typography.P>
</Typography.Prose>

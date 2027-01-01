<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { IsGreater, IsMd, IsSm, IsSmaller } from "@xurxomf/xvelte/hooks/is-size";
	import { m } from "#lib/paraglide/messages.js";

	const compact = new IsSmaller(IsSm);
	const expanded = new IsGreater(IsMd);
</script>

<Typography.P>
	{#if compact.current}
		{m.is_size_compact()}
	{:else if expanded.current}
		{m.is_size_expanded()}
	{/if}
</Typography.P>

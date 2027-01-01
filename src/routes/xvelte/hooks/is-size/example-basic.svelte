<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { Is2xl, IsLg, IsMd, IsSm, IsXl, IsXs } from "@xurxomf/xvelte/hooks/is-size";
	import { m } from "#lib/paraglide/messages.js";

	const sizes = [
		["xs", new IsXs()],
		["sm", new IsSm()],
		["md", new IsMd()],
		["lg", new IsLg()],
		["xl", new IsXl()],
		["2xl", new Is2xl()]
	] as const;
	const size = $derived(sizes.find(([, query]) => query.current)?.[0]);
</script>

<Typography.P>{m.is_size_viewport()} <Typography.InlineCode>{size ?? "—"}</Typography.InlineCode></Typography.P>

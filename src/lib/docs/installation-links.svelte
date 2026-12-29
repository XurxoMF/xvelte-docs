<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { localizeHref } from "#lib/paraglide/runtime.js";
	import type { InstallationPage } from "./installation";

	let { pages }: { pages: InstallationPage[] } = $props();
</script>

<ul class="mt-4 list-disc space-y-2 ps-5">
	{#each pages as { href, label } (href)}
		<li><Typography.Link href={localizeHref(href)}>{label()}</Typography.Link></li>
	{/each}
</ul>

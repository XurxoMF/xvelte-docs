<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { xvelteComponents } from "#lib/docs/xvelte-components.js";
	import { m } from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";
</script>

<Typography.H1>{m.docs_components()}</Typography.H1>

<ul class="mt-4 list-disc ps-5">
	{#each xvelteComponents.pages as { href, name } (href)}
		<li><Typography.Link href={localizeHref(href)}>{name}</Typography.Link></li>
	{/each}
</ul>

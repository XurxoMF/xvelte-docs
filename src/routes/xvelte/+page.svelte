<script lang="ts">
	import GitHubIcon from "@tabler/icons-svelte/icons/brand-github";
	import ProductIcon from "@tabler/icons-svelte/icons/stack-2";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { xvelte } from "#lib/docs/products.js";
	import { m } from "#lib/paraglide/messages.js";
</script>

<svelte:head>
	<title>{xvelte.name} · {m.site_title()}</title>
	<meta name="description" content={m.product_xvelte_description()} />
</svelte:head>

<section class="docs-hero rounded-xl border bg-card px-6 py-10 sm:px-10 sm:py-14">
	<div class="mb-4 grid size-11 place-items-center rounded-lg border border-primary/15 bg-primary/10 text-primary">
		<ProductIcon class="size-6" aria-hidden="true" />
	</div>
	<Typography.H1>{xvelte.name}</Typography.H1>
	<Typography.Leading class="mt-3 max-w-xl text-base leading-relaxed sm:text-lg">
		{m.product_xvelte_description()}
	</Typography.Leading>
	<div class="mt-6 flex flex-wrap items-center gap-3">
		<a class={Button.rootVariants({ variant: "outline", size: "sm" })} href={xvelte.repository}>
			<GitHubIcon aria-hidden="true" />
			{m.view_repository()}
		</a>
		<Typography.InlineCode>{xvelte.packageName}</Typography.InlineCode>
	</div>
</section>

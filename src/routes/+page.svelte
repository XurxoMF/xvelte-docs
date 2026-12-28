<script lang="ts">
	import ArrowRightIcon from "@tabler/icons-svelte/icons/arrow-right";
	import * as Card from "@xurxomf/xvelte/components/card";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";
	import { products } from "#lib/docs/products.js";
	import { productDescriptions, productIcons } from "#lib/docs/presentation.js";
</script>

<svelte:head>
	<title>{m.site_title()}</title>
	<meta name="description" content={m.home_description()} />
</svelte:head>

<section class="docs-hero relative overflow-hidden rounded-xl border bg-card px-6 py-13 sm:px-10 sm:py-18">
	<Typography.H1 class="relative max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
		{m.site_title()}
	</Typography.H1>
	<Typography.Leading class="relative mt-4 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
		{m.home_description()}
	</Typography.Leading>
</section>

<div class="mt-5 grid gap-4 sm:grid-cols-2">
	{#each products as product (product.id)}
		{const Icon = $derived(productIcons[product.id])}
		<Card.Root class="group relative gap-4 transition-colors hover:border-primary/45 focus-within:border-primary">
			<Card.Header class="gap-2">
				<div class="mb-2 grid size-10 place-items-center rounded-lg border border-primary/15 bg-primary/10 text-primary">
					<Icon class="size-5" aria-hidden="true" />
				</div>
				<Typography.H2 class="text-lg tracking-tight">
					<a href={localizeHref(`/${product.id}`)} class="after:absolute after:inset-0">
						{product.name}
					</a>
				</Typography.H2>
				<Card.Description class="leading-relaxed">{productDescriptions[product.id]()}</Card.Description>
			</Card.Header>
			<Card.Footer class="mt-auto justify-between gap-2">
				<Typography.InlineCode class="text-xs">{product.packageName}</Typography.InlineCode>
				<ArrowRightIcon class="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
			</Card.Footer>
		</Card.Root>
	{/each}
</div>

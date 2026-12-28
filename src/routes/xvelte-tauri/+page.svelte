<script lang="ts">
	import GitHubIcon from "@tabler/icons-svelte/icons/brand-github";
	import ProductIcon from "@tabler/icons-svelte/icons/terminal-2";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Card from "@xurxomf/xvelte/components/card";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { plugin, xvelteTauri } from "#lib/docs/products.js";
	import { m } from "#lib/paraglide/messages.js";
</script>

<svelte:head>
	<title>{xvelteTauri.name} · {m.site_title()}</title>
	<meta name="description" content={m.product_tauri_description()} />
</svelte:head>

<section class="docs-hero rounded-xl border bg-card px-6 py-10 sm:px-10 sm:py-14">
	<div class="mb-4 grid size-11 place-items-center rounded-lg border border-primary/15 bg-primary/10 text-primary">
		<ProductIcon class="size-6" aria-hidden="true" />
	</div>
	<Typography.H1>{xvelteTauri.name}</Typography.H1>
	<Typography.Leading class="mt-3 max-w-xl text-base leading-relaxed sm:text-lg">
		{m.product_tauri_description()}
	</Typography.Leading>
	<div class="mt-6 flex flex-wrap items-center gap-3">
		<a class={Button.rootVariants({ variant: "outline", size: "sm" })} href={xvelteTauri.repository}>
			<GitHubIcon aria-hidden="true" />
			{m.view_repository()}
		</a>
		<Typography.InlineCode>{xvelteTauri.packageName}</Typography.InlineCode>
	</div>
</section>

<section id="plugin" class="mt-5 scroll-mt-24">
	<Card.Root class="gap-4">
		<Card.Header>
			<Typography.H2 class="text-lg">{plugin.name}</Typography.H2>
			<Card.Description>{m.plugin_description()}</Card.Description>
		</Card.Header>
		<Card.Footer class="flex-wrap gap-2">
			<a class={Button.rootVariants({ variant: "outline", size: "sm" })} href={plugin.repository}>
				<GitHubIcon aria-hidden="true" />
				{m.view_repository()}
			</a>
			<Typography.InlineCode class="max-w-full break-all">{plugin.bindings}</Typography.InlineCode>
			<Typography.InlineCode>{plugin.crate}</Typography.InlineCode>
		</Card.Footer>
	</Card.Root>
</section>

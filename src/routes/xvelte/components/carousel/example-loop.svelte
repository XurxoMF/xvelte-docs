<script lang="ts">
	import * as Carousel from "@xurxomf/xvelte/components/carousel";
	import * as Card from "@xurxomf/xvelte/components/card";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Carousel.Root opts={{ loop: true }} aria-label={m.carousel_projects()} class="max-w-md">
	<Carousel.Content>
		{#each ["Atlas", "Brétema", "Compás"] as project (project)}
			<Carousel.Item aria-label={project}>
				<Card.Root class="h-32 justify-center">
					<Card.Content class="text-center">{project}</Card.Content>
				</Card.Root>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>

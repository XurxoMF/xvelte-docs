<script lang="ts">
	import * as StarRating from "@xurxomf/xvelte/components/star-rating";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let rating = $state(3);
</script>

<div class="space-y-2">
	<Typography.P>{m.star_rating_experience()} {rating} / 5</Typography.P>
	<StarRating.Root
		bind:value={rating}
		aria-label={m.star_rating_experience()}
		aria-valuetext={(value, max) => value + " " + m.star_rating_out_of() + " " + max}
	>
		{#snippet children({ items })}
			{#each items as { index, state } (index)}
				<StarRating.Star {index} {state} />
			{/each}
		{/snippet}
	</StarRating.Root>
</div>

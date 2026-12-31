<script lang="ts">
	import * as StarRating from "@xurxomf/xvelte/components/star-rating";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="space-y-2">
	<Typography.P>{m.star_rating_average()} 3.5 / 4</Typography.P>
	<StarRating.Root
		value={3.5} allowHalf readonly max={4}
		aria-label={m.star_rating_average()}
		aria-valuetext={(value, max) => value + " " + m.star_rating_out_of() + " " + max}
	>
		{#snippet children({ items })}
			{#each items as { index, state } (index)}
				<StarRating.Star {index} {state} />
			{/each}
		{/snippet}
	</StarRating.Root>
</div>

<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";

	const variants = [
		"default", "outline", "secondary", "ghost", "danger",
		"warning", "success", "info", "important", "link"
	] satisfies Button.RootVariants[];
</script>

<div class="flex flex-wrap items-center gap-2">
	{#each variants as variant (variant)}
		<Button.Root {variant}>{variant}</Button.Root>
	{/each}
</div>

<script lang="ts">
	import * as CodeBlock from "@xurxomf/xvelte/components/code-block";
	import { useHighlightedCode } from "@xurxomf/xvelte/hooks/use-highlighted-code";

	const source = '<p class="notice">{message}</p>';
	const lines = useHighlightedCode(() => source, () => "svelte");
</script>

<CodeBlock.Root>
	<CodeBlock.Content>
		{#each lines.current as line, index (index)}
			<CodeBlock.Line code={line} />
		{/each}
	</CodeBlock.Content>
</CodeBlock.Root>

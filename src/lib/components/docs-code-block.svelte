<script lang="ts">
	import * as CodeBlock from "@xurxomf/xvelte/components/code-block";
	import { useHighlightedCode } from "@xurxomf/xvelte/hooks/use-highlighted-code";
	import { m } from "#lib/paraglide/messages.js";

	let { source, language, filename }: {
		source: string;
		language: string;
		filename?: string;
	} = $props();

	const lines = useHighlightedCode(() => source, () => language);
</script>

<CodeBlock.Root>
	<CodeBlock.Header>
		<CodeBlock.Title>{filename ?? m.docs_code()}</CodeBlock.Title>
		<CodeBlock.Actions>
			<CodeBlock.CopyButton value={source} />
		</CodeBlock.Actions>
	</CodeBlock.Header>
	<CodeBlock.Content>
		{#each lines.current as line, index (index)}
			<CodeBlock.Line code={line} />
		{/each}
	</CodeBlock.Content>
</CodeBlock.Root>

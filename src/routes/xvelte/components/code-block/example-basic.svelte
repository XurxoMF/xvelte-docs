<script lang="ts">
	import * as CodeBlock from "@xurxomf/xvelte/components/code-block";
	import { useHighlightedCode } from "@xurxomf/xvelte/hooks/use-highlighted-code";
	import { m } from "#lib/paraglide/messages.js";

	const source = "const total = 4 + 8;\nconsole.log(total);";
	const lines = useHighlightedCode(() => source, () => "typescript");
</script>

<CodeBlock.Root>
	<CodeBlock.Header>
		<CodeBlock.Title>total.ts</CodeBlock.Title>
		<CodeBlock.Actions>
			<CodeBlock.CopyButton value={source} />
		</CodeBlock.Actions>
	</CodeBlock.Header>
	<CodeBlock.Content>
		{#each lines.current as line, index (index)}
			<CodeBlock.Line code={line} />
		{/each}
	</CodeBlock.Content>
	<CodeBlock.Footer>{m.code_block_total_output()}</CodeBlock.Footer>
</CodeBlock.Root>

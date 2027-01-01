<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as CodeBlock from "@xurxomf/xvelte/components/code-block";
	import { useHighlightedCode } from "@xurxomf/xvelte/hooks/use-highlighted-code";
	import { m } from "#lib/paraglide/messages.js";

	let language = $state("json");
	const lines = useHighlightedCode(() => '{ "count": 42 }', () => language);
</script>

<div class="space-y-3">
	<Button.Root variant="outline" onclick={() => (language = language === "json" ? "text" : "json")}>
		{language === "json" ? m.use_highlighted_code_plain() : m.use_highlighted_code_json()}
	</Button.Root>
	<CodeBlock.Root>
		<CodeBlock.Content>
			{#each lines.current as line, index (index)}
				<CodeBlock.Line code={line} />
			{/each}
		</CodeBlock.Content>
	</CodeBlock.Root>
</div>

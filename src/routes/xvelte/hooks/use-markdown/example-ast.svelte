<script lang="ts">
	import * as CodeBlock from "@xurxomf/xvelte/components/code-block";
	import { parseMarkdown } from "@xurxomf/xvelte/hooks/use-markdown";
	import { m } from "#lib/paraglide/messages.js";

	const ast = parseMarkdown(m.use_markdown_ast_source());
	const metadata = ast.children.map(({ type, data }) => ({ type, data }));
</script>

<CodeBlock.Root>
	<CodeBlock.Content code={JSON.stringify(metadata, null, 2)} />
</CodeBlock.Root>

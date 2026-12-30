<script lang="ts">
	import * as CodeBlock from "@xurxomf/xvelte/components/code-block";
	import { m } from "#lib/paraglide/messages.js";

	const output = [m.code_block_queued(), m.code_block_running(), m.code_block_done()].join("\n");
</script>

<CodeBlock.Root>
	<CodeBlock.Actions>
		<CodeBlock.CopyButton value={output} />
	</CodeBlock.Actions>
	<CodeBlock.Content code={output} lineNumbers startLine={12} />
</CodeBlock.Root>

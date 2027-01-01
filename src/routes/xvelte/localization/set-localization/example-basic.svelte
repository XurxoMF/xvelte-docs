<script lang="ts">
	import * as CodeBlock from "@xurxomf/xvelte/components/code-block";
	import { setLocalization } from "@xurxomf/xvelte/localization";
	import { m } from "#lib/paraglide/messages.js";

	setLocalization({
		locale: m.localization_demo_locale(),
		messages: { xvelte_early_swan_copy: () => m.localization_demo_copy() }
	});
</script>

<CodeBlock.Root>
	<CodeBlock.Header>
		<CodeBlock.Title>example.txt</CodeBlock.Title>
		<CodeBlock.Actions>
			<CodeBlock.CopyButton value={m.localization_demo_text()} />
		</CodeBlock.Actions>
	</CodeBlock.Header>
	<CodeBlock.Content code={m.localization_demo_text()} />
</CodeBlock.Root>

<script lang="ts">
	import * as CodeBlock from "@xurxomf/xvelte/components/code-block";
	import { LocalizationProvider } from "@xurxomf/xvelte/localization";
	import { m } from "#lib/paraglide/messages.js";
</script>

<LocalizationProvider
	locale={m.localization_demo_locale()}
	messages={{ xvelte_early_swan_copy: () => m.localization_demo_copy() }}
>
	<CodeBlock.Root>
		<CodeBlock.Header>
			<CodeBlock.Title>example.txt</CodeBlock.Title>
			<CodeBlock.Actions>
				<CodeBlock.CopyButton value={m.localization_demo_text()} />
			</CodeBlock.Actions>
		</CodeBlock.Header>
		<CodeBlock.Content code={m.localization_demo_text()} />
	</CodeBlock.Root>
</LocalizationProvider>

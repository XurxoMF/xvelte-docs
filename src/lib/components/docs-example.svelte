<script lang="ts">
	import type { Snippet } from "svelte";
	import * as Card from "@xurxomf/xvelte/components/card";
	import * as Tabs from "@xurxomf/xvelte/components/tabs";
	import { m } from "#lib/paraglide/messages.js";
	import DocsCodeBlock from "./docs-code-block.svelte";

	let { children, source, filename, language = "svelte" }: {
		children: Snippet;
		source: string;
		filename?: string;
		language?: string;
	} = $props();

	const messagesImport = 'import { m } from "#lib/paraglide/messages.js";';
	const standaloneSource = $derived.by(() => {
		if (!source.includes(messagesImport)) return source;

		const localized = source.replace(/\bm\.(\w+)\(\)/g, (call, key: string) => {
			const message: unknown = Object.hasOwn(m, key) ? Reflect.get(m, key) : undefined;
			return typeof message === "function"
				? JSON.stringify(message()).replaceAll("<", "\\u003c")
				: call;
		});

		return /\bm\./.test(localized)
			? localized
			: localized.replace(/^\s*import \{ m \} from "#lib\/paraglide\/messages\.js";\r?\n/m, "");
	});
</script>

<Tabs.Root value="preview">
	<Tabs.List>
		<Tabs.Trigger value="preview">{m.docs_preview()}</Tabs.Trigger>
		<Tabs.Trigger value="code">{m.docs_code()}</Tabs.Trigger>
	</Tabs.List>

	<Tabs.Content value="preview">
		<Card.Root>
			<Card.Content>
				{@render children()}
			</Card.Content>
		</Card.Root>
	</Tabs.Content>

	<Tabs.Content value="code">
		<DocsCodeBlock source={standaloneSource} {language} {filename} />
	</Tabs.Content>
</Tabs.Root>

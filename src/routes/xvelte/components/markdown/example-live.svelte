<script lang="ts">
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Markdown from "@xurxomf/xvelte/components/markdown";
	import * as Textarea from "@xurxomf/xvelte/components/textarea";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { parseMarkdown } from "@xurxomf/xvelte/hooks/use-markdown";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let source = $state(m.markdown_live_source());
	const ast = $derived(parseMarkdown(source));
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.markdown_edit_source()}</Label.Root>
	<Textarea.Root {id} bind:value={source} />
	<Typography.Prose>
		<Markdown.Root {ast} showCopyButton={false} />
	</Typography.Prose>
</div>

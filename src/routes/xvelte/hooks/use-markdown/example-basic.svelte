<script lang="ts">
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Markdown from "@xurxomf/xvelte/components/markdown";
	import * as Textarea from "@xurxomf/xvelte/components/textarea";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { UseMarkdown } from "@xurxomf/xvelte/hooks/use-markdown";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const markdown = new UseMarkdown(m.markdown_live_source());
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.markdown_edit_source()}</Label.Root>
	<Textarea.Root {id} bind:value={markdown.source} />
	<Typography.Prose>
		<Markdown.Root ast={markdown.current} />
	</Typography.Prose>
</div>

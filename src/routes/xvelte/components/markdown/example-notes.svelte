<script lang="ts">
	import * as Markdown from "@xurxomf/xvelte/components/markdown";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { parseMarkdown } from "@xurxomf/xvelte/hooks/use-markdown";
	import { m } from "#lib/paraglide/messages.js";

	const ast = parseMarkdown(m.markdown_notes_source());
</script>

<Typography.Prose>
	<Markdown.Root {ast} />
</Typography.Prose>

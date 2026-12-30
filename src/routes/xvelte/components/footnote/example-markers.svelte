<script lang="ts">
	import * as Footnote from "@xurxomf/xvelte/components/footnote";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const note = id + "-note";
	const ref = id + "-ref";
</script>


<Typography.P>
	{m.footnote_timezone()}<Footnote.Reference id={ref} href={"#" + note} number={1} aria-label={m.footnote_timezone_link()}>*</Footnote.Reference>.
</Typography.P>

<Footnote.Root class="mt-4">
	<Footnote.List>
		<Footnote.Item id={note}>
			{m.footnote_utc()}
			<Footnote.BackReference href={"#" + ref} number={1} aria-label={m.footnote_return_timezone()}>←</Footnote.BackReference>
		</Footnote.Item>
	</Footnote.List>
</Footnote.Root>

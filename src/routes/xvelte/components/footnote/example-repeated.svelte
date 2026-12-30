<script lang="ts">
	import * as Footnote from "@xurxomf/xvelte/components/footnote";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const note = id + "-note";
	const ref = id + "-ref";
</script>


<Typography.P>
	{m.footnote_export()}<Footnote.Reference id={ref} href={"#" + note} number={1} />.
	{m.footnote_dashboard()}<Footnote.Reference id={ref + "-2"} href={"#" + note} number={1} />.
</Typography.P>

<Footnote.Root class="mt-4">
	<Footnote.List>
		<Footnote.Item id={note}>
			{m.footnote_summary()}
			<Footnote.BackReference href={"#" + ref} number={1} />
			<Footnote.BackReference href={"#" + ref + "-2"} number={1} occurrence={2} />
		</Footnote.Item>
	</Footnote.List>
</Footnote.Root>

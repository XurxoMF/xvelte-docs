<script lang="ts">
	import * as Textarea from "@xurxomf/xvelte/components/textarea";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const max = 120;
	let bio = $state("");
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.textarea_bio()}</Label.Root>
	<Textarea.Root {id} bind:value={bio} maxlength={max} aria-describedby={id + "-count"} />
	<Typography.P id={id + "-count"}>{m.textarea_characters()} {bio.length} / {max}</Typography.P>
</div>

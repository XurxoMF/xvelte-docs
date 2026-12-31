<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as QrCode from "@xurxomf/xvelte/components/qr-code";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let text = $state("https://xvelte.xurxomf.com");
</script>

<div class="space-y-2">
	<Label.Root for={id}>{m.qr_code_text()}</Label.Root>
	<Input.Root {id} bind:value={text} maxlength={120} />
	<div aria-hidden="true"><QrCode.Root value={text} /></div>
</div>

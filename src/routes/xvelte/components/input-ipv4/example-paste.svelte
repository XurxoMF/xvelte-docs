<script lang="ts">
	import * as InputIPv4 from "@xurxomf/xvelte/components/input-ipv4";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let address = $state<string | null>(null);
</script>

<div class="space-y-2">
	<Typography.P {id}>{m.input_ipv4_address()}</Typography.P>
	<InputIPv4.Root role="group" aria-labelledby={id} placeholder="192.0.2.10" separator="_" bind:value={address} />
	<Typography.P role="status">{address ?? "—"}</Typography.P>
</div>

<script lang="ts">
	import * as InputIPv6 from "@xurxomf/xvelte/components/input-ipv6";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let address = $state<string | null>(null);
</script>

<div class="space-y-2">
	<Typography.P {id}>{m.input_ipv6_address()}</Typography.P>
	<InputIPv6.Root role="group" aria-labelledby={id} placeholder="2001:db8::1" bind:value={address} />
	<Typography.P role="status">{address ?? "—"}</Typography.P>
</div>

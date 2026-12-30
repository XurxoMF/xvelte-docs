<script lang="ts">
	import * as InputIPv6 from "@xurxomf/xvelte/components/input-ipv6";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let address = $state<string | null>(null);
	let valid = $state(false);
</script>

<div class="space-y-2">
	<Typography.P {id}>{m.input_ipv6_address()}</Typography.P>
	<InputIPv6.Root name="address" role="group" aria-labelledby={id} bind:value={address} bind:valid />
	<Typography.P role="status">{valid ? address : m.input_ipv6_incomplete()}</Typography.P>
</div>

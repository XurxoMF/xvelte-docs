<script lang="ts">
	import { isValidIPv4, safeParseIPv4 } from "@xurxomf/xvelte/components/input-ipv4";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const address = "192.0.2";
	const segments = safeParseIPv4(address);
	const valid = isValidIPv4(address);
</script>

<Typography.P><Typography.InlineCode>{address}</Typography.InlineCode></Typography.P>
<Typography.P>{valid ? m.input_ip_valid() : m.input_ipv4_incomplete()}</Typography.P>
<Typography.P><Typography.InlineCode>{JSON.stringify(segments)}</Typography.InlineCode></Typography.P>

<script lang="ts">
	import { isValidIPv6, safeParseIPv6 } from "@xurxomf/xvelte/components/input-ipv6";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const address = "2001:DB8::1";
	const segments = safeParseIPv6(address);
	const valid = isValidIPv6(address);
</script>

<Typography.P><Typography.InlineCode>{address}</Typography.InlineCode></Typography.P>
<Typography.P>{valid ? m.input_ip_valid() : m.input_ipv6_incomplete()}</Typography.P>
<Typography.P><Typography.InlineCode>{JSON.stringify(segments)}</Typography.InlineCode></Typography.P>

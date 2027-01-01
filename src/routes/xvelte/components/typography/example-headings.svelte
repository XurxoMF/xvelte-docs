<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Typography.Prose>
	<Typography.H2>{m.typography_reference()}</Typography.H2>
	<Typography.H3>{m.typography_settings()}</Typography.H3>
	<Typography.H4>{m.typography_notifications()}</Typography.H4>
	<Typography.H5>{m.typography_email()}</Typography.H5>
	<Typography.H6>{m.typography_frequency()}</Typography.H6>
	<Typography.P>{m.typography_frequency_detail()}</Typography.P>
</Typography.Prose>

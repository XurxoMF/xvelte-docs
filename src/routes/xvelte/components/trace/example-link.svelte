<script lang="ts">
	import * as Trace from "@xurxomf/xvelte/components/trace";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="space-y-3">
	<Trace.Root>
		<Typography.Link href={"#" + id}>
			<Trace.Line>
				<Trace.Title>{m.trace_open_summary()}</Trace.Title>
			</Trace.Line>
		</Typography.Link>
	</Trace.Root>
	<Typography.P {id}>{m.trace_summary()}</Typography.P>
</div>

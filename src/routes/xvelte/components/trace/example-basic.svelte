<script lang="ts">
	import * as Trace from "@xurxomf/xvelte/components/trace";
	import * as Spinner from "@xurxomf/xvelte/components/spinner";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Trace.Root>
	<Trace.Line>
		<Trace.Icon>✓</Trace.Icon>
		<Trace.Title>{m.trace_config_loaded()}</Trace.Title>
		<Trace.Description>120 ms</Trace.Description>
	</Trace.Line>
	<Trace.Line status="running">
		<Trace.Icon><Spinner.Root /></Trace.Icon>
		<Trace.Title>{m.trace_checking()}</Trace.Title>
	</Trace.Line>
	<Trace.Line status="pending">
		<Trace.Icon>·</Trace.Icon>
		<Trace.Title>{m.trace_waiting()}</Trace.Title>
	</Trace.Line>
	<Trace.Line status="error">
		<Trace.Icon>!</Trace.Icon>
		<Trace.Title>{m.trace_read_error()}</Trace.Title>
	</Trace.Line>
</Trace.Root>

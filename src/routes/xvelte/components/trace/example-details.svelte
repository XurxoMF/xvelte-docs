<script lang="ts">
	import * as Trace from "@xurxomf/xvelte/components/trace";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Trace.Root>
	<Trace.Collapsible>
		<Trace.CollapsibleTrigger>
			<Trace.Line status="error">
				<Trace.Icon>!</Trace.Icon>
				<Trace.Title>{m.trace_validation_failed()}</Trace.Title>
				<Trace.Description>48 ms</Trace.Description>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent>
			<Typography.P>{m.trace_missing_config()} <Typography.InlineCode>config.json</Typography.InlineCode></Typography.P>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</Trace.Root>

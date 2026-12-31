<script lang="ts">
	import * as Tabs from "@xurxomf/xvelte/components/tabs";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Tabs.Root value="summary" activationMode="manual">
	<Tabs.List variant="line" aria-label={m.tabs_reports()}>
		<Tabs.Trigger value="summary">{m.tabs_summary()}</Tabs.Trigger>
		<Tabs.Trigger value="details">{m.tabs_details()}</Tabs.Trigger>
		<Tabs.Trigger value="export" disabled>{m.tabs_export()}</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="summary">
		<Typography.P>{m.tabs_summary_detail()}</Typography.P>
	</Tabs.Content>
	<Tabs.Content value="details">
		<Typography.P>{m.tabs_details_detail()}</Typography.P>
	</Tabs.Content>
	<Tabs.Content value="export">
		<Typography.P>{m.tabs_export_detail()}</Typography.P>
	</Tabs.Content>
</Tabs.Root>

<script lang="ts">
	import * as Tabs from "@xurxomf/xvelte/components/tabs";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Tabs.Root value="general" orientation="vertical">
	<Tabs.List aria-label={m.tabs_settings()}>
		<Tabs.Trigger value="general">{m.tabs_general()}</Tabs.Trigger>
		<Tabs.Trigger value="security">{m.tabs_security()}</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="general">
		<Typography.P>{m.tabs_general_detail()}</Typography.P>
	</Tabs.Content>
	<Tabs.Content value="security">
		<Typography.P>{m.tabs_security_detail()}</Typography.P>
	</Tabs.Content>
</Tabs.Root>

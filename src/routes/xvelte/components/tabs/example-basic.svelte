<script lang="ts">
	import * as Tabs from "@xurxomf/xvelte/components/tabs";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Tabs.Root value="profile">
	<Tabs.List aria-label={m.tabs_account()}>
		<Tabs.Trigger value="profile">{m.tabs_profile()}</Tabs.Trigger>
		<Tabs.Trigger value="activity">{m.tabs_activity()}</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="profile">
		<Typography.P>{m.tabs_profile_detail()}</Typography.P>
	</Tabs.Content>
	<Tabs.Content value="activity">
		<Typography.P>{m.tabs_activity_detail()}</Typography.P>
	</Tabs.Content>
</Tabs.Root>

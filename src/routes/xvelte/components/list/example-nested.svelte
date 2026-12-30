<script lang="ts">
	import * as List from "@xurxomf/xvelte/components/list";
	import { m } from "#lib/paraglide/messages.js";
</script>


<List.Root>
	<List.Item>
		{m.list_planning()}
		<List.Root spacing="none">
			<List.Item>{m.list_milestones()}</List.Item>
			<List.Item>{m.list_owners()}</List.Item>
		</List.Root>
	</List.Item>
	<List.Item>{m.list_delivery()}</List.Item>
</List.Root>

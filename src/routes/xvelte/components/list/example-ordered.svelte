<script lang="ts">
	import * as List from "@xurxomf/xvelte/components/list";
	import { m } from "#lib/paraglide/messages.js";
</script>


<List.Root variant="ordered" start={3} spacing="compact">
	<List.Item>{m.list_review_draft()}</List.Item>
	<List.Item>{m.list_request_approval()}</List.Item>
	<List.Item>{m.list_publish_update()}</List.Item>
</List.Root>

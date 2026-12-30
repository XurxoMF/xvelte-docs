<script lang="ts">
	import * as List from "@xurxomf/xvelte/components/list";
	import { m } from "#lib/paraglide/messages.js";
</script>


<List.Root>
	<List.Item>{m.list_design_files()}</List.Item>
	<List.Item>{m.list_release_notes()}</List.Item>
	<List.Item>{m.list_test_results()}</List.Item>
</List.Root>

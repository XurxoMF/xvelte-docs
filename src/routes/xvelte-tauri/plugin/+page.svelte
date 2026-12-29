<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { plugin } from "#lib/docs/products.js";
	import { m } from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";
</script>

<Typography.H1>{plugin.name}</Typography.H1>
<Typography.P class="mt-4">
	<Typography.Link href={localizeHref("/xvelte-tauri/plugin/installation")}>
		{m.docs_install_tauri_plugin()}
	</Typography.Link>
</Typography.P>

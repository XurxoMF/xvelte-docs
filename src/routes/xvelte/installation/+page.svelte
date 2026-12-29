<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import InstallationLinks from "#lib/docs/installation-links.svelte";
	import { tauriWebSpa, xvelteInstallation } from "#lib/docs/installation.js";
	import { m } from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";
</script>

<Typography.H1>{m.docs_installation()}</Typography.H1>
<InstallationLinks pages={xvelteInstallation} />
<Typography.P class="mt-4">
	<Typography.Link href={localizeHref(tauriWebSpa.href)}>{m.docs_use_tauri()}</Typography.Link>
</Typography.P>

<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import InstallationLinks from "#lib/docs/installation-links.svelte";
	import { tauriInstallation } from "#lib/docs/installation.js";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Typography.H1>{m.docs_installation()}</Typography.H1>
<InstallationLinks pages={tauriInstallation} />

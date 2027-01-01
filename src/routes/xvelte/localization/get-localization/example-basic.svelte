<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { getLocalization } from "@xurxomf/xvelte/localization";
	import { m } from "#lib/paraglide/messages.js";

	const localization = getLocalization();
</script>

<Typography.P>{m.localization_locale_label()} {localization.locale}</Typography.P>
<Typography.P>{m.localization_message_label()} {localization.messages.xvelte_early_swan_copy()}</Typography.P>

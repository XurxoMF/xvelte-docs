<script lang="ts">
	import * as Spinner from "@xurxomf/xvelte/components/spinner";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Spinner.Root class="size-6" aria-label={m.spinner_refreshing()} />

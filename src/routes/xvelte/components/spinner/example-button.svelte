<script lang="ts">
	import * as Spinner from "@xurxomf/xvelte/components/spinner";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Button.Root disabled aria-busy="true">
	<Spinner.Root aria-hidden="true" />
	{m.spinner_saving()}
</Button.Root>

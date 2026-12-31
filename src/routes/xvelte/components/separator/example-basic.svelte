<script lang="ts">
	import * as Separator from "@xurxomf/xvelte/components/separator";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="space-y-3">
	<Typography.P>{m.separator_subtotal()} <strong>24 €</strong></Typography.P>
	<Separator.Root decorative />
	<Typography.P>{m.separator_total()} <strong>30 €</strong></Typography.P>
</div>

<script lang="ts">
	import * as Badge from "@xurxomf/xvelte/components/badge";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { toast } from "@xurxomf/xvelte/components/sonner";
	import { m } from "#lib/paraglide/messages.js";
</script>

{#snippet label()}{m.sonner_custom_notice()}{/snippet}

<Button.Root onclick={() => toast.custom(Badge.Root, { componentProps: { children: label } })}>
	{m.sonner_show_custom()}
</Button.Root>

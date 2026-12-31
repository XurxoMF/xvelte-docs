<script lang="ts">
	import { toast } from "@xurxomf/xvelte/components/sonner";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Button.Root onclick={() => toast.success(m.sonner_saved())}>
	{m.button_save_changes()}
</Button.Root>

<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import { toast } from "@xurxomf/xvelte/components/sonner";
	import { m } from "#lib/paraglide/messages.js";

	function showLoading() {
		const id = toast.loading(m.sonner_syncing());
		setTimeout(() => toast.dismiss(id), 2000);
	}
</script>

<div class="flex flex-wrap gap-2">
	<Button.Root onclick={() => toast.message(m.sonner_message_notice())}>{m.sonner_variant_message()}</Button.Root>
	<Button.Root onclick={() => toast.success(m.sonner_saved())}>{m.sonner_variant_success()}</Button.Root>
	<Button.Root onclick={() => toast.info(m.sonner_info_notice())}>{m.sonner_variant_info()}</Button.Root>
	<Button.Root onclick={() => toast.warning(m.sonner_warning_notice())}>{m.sonner_variant_warning()}</Button.Root>
	<Button.Root onclick={() => toast.error(m.sonner_error_notice())}>{m.sonner_variant_error()}</Button.Root>
	<Button.Root onclick={showLoading}>{m.sonner_variant_loading()}</Button.Root>
</div>

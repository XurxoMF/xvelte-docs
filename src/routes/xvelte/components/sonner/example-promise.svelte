<script lang="ts">
	import { toast } from "@xurxomf/xvelte/components/sonner";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	function saveReport() {
		const report = new Promise<void>((resolve) => setTimeout(resolve, 900));
		toast.promise(report, {
			loading: m.sonner_saving_report(),
			success: m.sonner_report_saved(),
			error: m.sonner_report_error(),
		});
	}
</script>

<Button.Root onclick={saveReport}>{m.sonner_save_report()}</Button.Root>

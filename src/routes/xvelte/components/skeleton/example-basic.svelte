<script lang="ts">
	import * as Skeleton from "@xurxomf/xvelte/components/skeleton";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="space-y-2" role="status">
	<Typography.P>{m.skeleton_profile_loading()}</Typography.P>
	<div class="flex items-center gap-3" aria-hidden="true">
		<Skeleton.Root class="size-10 rounded-full" />
		<div class="space-y-2">
			<Skeleton.Root class="h-4 w-32" />
			<Skeleton.Root class="h-3 w-24" />
		</div>
	</div>
</div>

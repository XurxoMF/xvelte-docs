<script lang="ts">
	import * as Avatar from "@xurxomf/xvelte/components/avatar";
	import * as QrCode from "@xurxomf/xvelte/components/qr-code";
	import * as Typography from "@xurxomf/xvelte/components/typography";

	const url = "https://xvelte.xurxomf.com";
</script>

<div class="space-y-2">
	<div aria-hidden="true">
		<QrCode.Root value={url} size={160} margin={4} errorCorrection="H">
			{#snippet logo()}
				<Avatar.Root size="sm"><Avatar.Fallback>X</Avatar.Fallback></Avatar.Root>
			{/snippet}
		</QrCode.Root>
	</div>
	<Typography.P><Typography.Link href={url}>{url}</Typography.Link></Typography.P>
</div>

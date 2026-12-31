<script lang="ts">
	import * as QrCode from "@xurxomf/xvelte/components/qr-code";
	import * as Typography from "@xurxomf/xvelte/components/typography";

	const url = "https://xvelte.xurxomf.com";
</script>

<div class="space-y-2">
	<div aria-hidden="true"><QrCode.Root value={url} /></div>
	<Typography.P><Typography.Link href={url}>{url}</Typography.Link></Typography.P>
</div>

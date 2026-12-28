<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
</script>

<svelte:head>
	<title>Documentación de Xvelte</title>
</svelte:head>

<Typography.Prose>
	<Typography.H1>Ola, mundo!</Typography.H1>

	<section class="space-y-2" aria-labelledby="xvelte">
		<Typography.H2 id="xvelte">Xvelte</Typography.H2>
		<Typography.InlineCode>@xurxomf/xvelte</Typography.InlineCode>
	</section>

	<section class="space-y-2" aria-labelledby="xvelte-tauri">
		<Typography.H2 id="xvelte-tauri">Xvelte para Tauri</Typography.H2>
		<ul class="flex flex-wrap gap-2">
			<li><Typography.InlineCode>@xurxomf/xvelte-tauri</Typography.InlineCode></li>
			<li><Typography.InlineCode>@xurxomf/tauri-plugin-xvelte</Typography.InlineCode></li>
			<li><Typography.InlineCode>tauri-plugin-xvelte</Typography.InlineCode></li>
		</ul>
	</section>
</Typography.Prose>

<script lang="ts">
	import * as Chart from "@xurxomf/xvelte/components/chart";
	import { LineChart } from "layerchart";
	import { m } from "#lib/paraglide/messages.js";

	const data = [
		{ day: 1, requests: 40 },
		{ day: 2, requests: 58 },
		{ day: 3, requests: 51 },
		{ day: 4, requests: 76 }
	];
	const config = { requests: { label: m.chart_requests(), color: "var(--chart-3)" } };
	const series = [{ key: "requests", label: config.requests.label, color: "var(--color-requests)" }];
</script>

<Chart.Container {config} role="group" aria-label={m.chart_requests()} class="min-h-56 w-full">
	<LineChart {data} x="day" {series} axis="y">
		{#snippet tooltip()}
			<Chart.Tooltip indicator="line" hideLabel />
		{/snippet}
	</LineChart>
</Chart.Container>

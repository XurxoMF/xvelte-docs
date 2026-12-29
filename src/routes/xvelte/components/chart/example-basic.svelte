<script lang="ts">
	import * as Chart from "@xurxomf/xvelte/components/chart";
	import { BarChart } from "layerchart";
	import { m } from "#lib/paraglide/messages.js";

	const data = [
		{ month: m.chart_jan(), desktop: 120, mobile: 80 },
		{ month: m.chart_feb(), desktop: 170, mobile: 130 },
		{ month: m.chart_mar(), desktop: 145, mobile: 160 }
	];
	const config = {
		desktop: { label: m.chart_desktop(), color: "var(--chart-1)" },
		mobile: { label: m.chart_mobile(), color: "var(--chart-2)" }
	};
	const series = [
		{ key: "desktop", label: config.desktop.label, color: "var(--color-desktop)" },
		{ key: "mobile", label: config.mobile.label, color: "var(--color-mobile)" }
	];
</script>

<Chart.Container {config} role="group" aria-label={m.chart_visitors()} class="min-h-56 w-full">
	<BarChart {data} x="month" {series} axis="x" seriesLayout="group" legend>
		{#snippet tooltip()}
			<Chart.Tooltip />
		{/snippet}
	</BarChart>
</Chart.Container>

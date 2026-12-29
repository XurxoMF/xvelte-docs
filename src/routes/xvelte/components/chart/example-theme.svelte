<script lang="ts">
	import * as Chart from "@xurxomf/xvelte/components/chart";
	import { BarChart } from "layerchart";
	import { m } from "#lib/paraglide/messages.js";

	const data = [
		{ month: m.chart_jan(), orders: 36 },
		{ month: m.chart_feb(), orders: 49 },
		{ month: m.chart_mar(), orders: 63 }
	];
	const config = {
		orders: {
			label: m.chart_orders(),
			theme: { light: "var(--chart-1)", dark: "var(--chart-4)" }
		}
	};
	const series = [{ key: "orders", label: config.orders.label, color: "var(--color-orders)" }];
</script>

<Chart.Container {config} role="group" aria-label={m.chart_orders()} class="min-h-56 w-full">
	<BarChart {data} x="month" {series} axis="x">
		{#snippet tooltip()}
			<Chart.Tooltip />
		{/snippet}
	</BarChart>
</Chart.Container>

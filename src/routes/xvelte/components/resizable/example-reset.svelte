<script lang="ts">
	import * as Resizable from "@xurxomf/xvelte/components/resizable";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let group: Resizable.PaneGroupProps["this"];
</script>

<Button.Root variant="outline" onclick={() => group?.setLayout([50, 50])}>
	{m.resizable_reset()}
</Button.Root>
<div class="mt-3 h-28">
	<Resizable.PaneGroup bind:this={group} direction="horizontal">
		<Resizable.Pane defaultSize={50} minSize={25}>
			<div class="grid h-full place-items-center"><Typography.P>{m.resizable_files()}</Typography.P></div>
		</Resizable.Pane>
		<Resizable.Handle withHandle aria-label={m.resizable_horizontal_handle()} />
		<Resizable.Pane defaultSize={50} minSize={25}>
			<div class="grid h-full place-items-center"><Typography.P>{m.resizable_editor()}</Typography.P></div>
		</Resizable.Pane>
	</Resizable.PaneGroup>
</div>

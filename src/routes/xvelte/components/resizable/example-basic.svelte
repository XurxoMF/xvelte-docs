<script lang="ts">
	import * as Resizable from "@xurxomf/xvelte/components/resizable";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="h-28">
	<Resizable.PaneGroup direction="horizontal">
		<Resizable.Pane defaultSize={40} minSize={25}>
			<div class="grid h-full place-items-center"><Typography.P>{m.resizable_files()}</Typography.P></div>
		</Resizable.Pane>
		<Resizable.Handle withHandle aria-label={m.resizable_horizontal_handle()} />
		<Resizable.Pane defaultSize={60} minSize={25}>
			<div class="grid h-full place-items-center"><Typography.P>{m.resizable_editor()}</Typography.P></div>
		</Resizable.Pane>
	</Resizable.PaneGroup>
</div>

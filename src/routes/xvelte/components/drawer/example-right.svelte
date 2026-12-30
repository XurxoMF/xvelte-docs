<script lang="ts">
	import * as Drawer from "@xurxomf/xvelte/components/drawer";
	import { rootVariants } from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Drawer.Root direction="right">
	<Drawer.Trigger class={rootVariants()}>{m.drawer_filters_trigger()}</Drawer.Trigger>
	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>{m.drawer_filters_title()}</Drawer.Title>
			<Drawer.Description>{m.drawer_filters_body()}</Drawer.Description>
		</Drawer.Header>

		<Drawer.Footer>
			<Drawer.Close class={rootVariants({ variant: "outline" })}>{m.dialog_done()}</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>

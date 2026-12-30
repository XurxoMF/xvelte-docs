<script lang="ts">
	import * as Drawer from "@xurxomf/xvelte/components/drawer";
	import { rootVariants } from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Drawer.Root>
	<Drawer.Trigger class={rootVariants()}>{m.drawer_account_trigger()}</Drawer.Trigger>
	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>{m.drawer_account_title()}</Drawer.Title>
			<Drawer.Description>{m.drawer_account_body()}</Drawer.Description>
		</Drawer.Header>

		<Drawer.Footer>
			<Drawer.NestedRoot>
				<Drawer.Trigger class={rootVariants()}>{m.drawer_preferences_trigger()}</Drawer.Trigger>
				<Drawer.Content>
					<Drawer.Header>
						<Drawer.Title>{m.drawer_preferences_title()}</Drawer.Title>
						<Drawer.Description>{m.drawer_preferences_body()}</Drawer.Description>
					</Drawer.Header>
					<Drawer.Footer>
						<Drawer.Close class={rootVariants({ variant: "outline" })}>{m.drawer_back()}</Drawer.Close>
					</Drawer.Footer>
				</Drawer.Content>
			</Drawer.NestedRoot>
			<Drawer.Close class={rootVariants({ variant: "outline" })}>{m.dialog_done()}</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>

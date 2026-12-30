<script lang="ts">
	import * as NavigationMenu from "@xurxomf/xvelte/components/navigation-menu";
	import { m } from "#lib/paraglide/messages.js";
</script>

<NavigationMenu.Root aria-label={m.navigation_menu_main()}>
	<NavigationMenu.List>
		<NavigationMenu.Item>
			<NavigationMenu.Trigger>{m.navigation_menu_resources()}</NavigationMenu.Trigger>
			<NavigationMenu.Content>
				<div>
					<NavigationMenu.Link href="https://svelte.dev/docs/svelte">Svelte</NavigationMenu.Link>
					<NavigationMenu.Link href="https://svelte.dev/docs/kit">SvelteKit</NavigationMenu.Link>
				</div>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item>
			<NavigationMenu.Link href="https://xvelte.xurxomf.com">Xvelte</NavigationMenu.Link>
		</NavigationMenu.Item>
		<NavigationMenu.Indicator />
	</NavigationMenu.List>
</NavigationMenu.Root>

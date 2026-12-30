<script lang="ts">
	import * as NavigationMenu from "@xurxomf/xvelte/components/navigation-menu";
	import { m } from "#lib/paraglide/messages.js";
</script>

<NavigationMenu.Root aria-label={m.navigation_menu_docs()}>
	<NavigationMenu.List>
		<NavigationMenu.Item>
			<NavigationMenu.Link href="https://svelte.dev/docs/svelte" active>Svelte</NavigationMenu.Link>
		</NavigationMenu.Item>
		<NavigationMenu.Item>
			<NavigationMenu.Link href="https://svelte.dev/docs/kit">SvelteKit</NavigationMenu.Link>
		</NavigationMenu.Item>
	</NavigationMenu.List>
</NavigationMenu.Root>

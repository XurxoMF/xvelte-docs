<script lang="ts">
	import { asset } from "$app/paths";
	import { page } from "$app/state";
	import HomeIcon from "@tabler/icons-svelte/icons/home-2";
	import PlugIcon from "@tabler/icons-svelte/icons/plug";
	import * as Sidebar from "@xurxomf/xvelte/components/sidebar";
	import { m } from "#lib/paraglide/messages.js";
	import { deLocalizeUrl, localizeHref } from "#lib/paraglide/runtime.js";
	import { plugin, products } from "#lib/docs/products.js";
	import { productIcons } from "#lib/docs/presentation.js";
	import { tauriHooks, xvelteHooks } from "#lib/docs/hooks.js";
	import { xvelteAttachments } from "#lib/docs/xvelte-attachments.js";
	import { xvelteComponents } from "#lib/docs/xvelte-components.js";
	import { xvelteLocalization } from "#lib/docs/xvelte-localization.js";

	const sidebar = Sidebar.getSidebarContext();
	const pathname = $derived(deLocalizeUrl(page.url).pathname);
	const collapsed = $derived(!sidebar.open && !sidebar.isMobile);

	function closeMobile() {
		sidebar.setOpenMobile(false);
	}
</script>

<Sidebar.Header inert={collapsed} class="justify-center border-b border-sidebar-border px-4 py-3.5">
	<Sidebar.Menu>
		<Sidebar.MenuItem>
			<Sidebar.MenuButton class="h-10 gap-2.5 px-1.5" tooltipContent="Xvelte">
				{#snippet child({ props })}
					<a {...props} href={localizeHref("/")} onclick={closeMobile}>
						<img src={asset("favicon.png")} alt="" width="32" height="32" class="size-8 shrink-0 rounded-md" />
						<span class="text-base font-semibold tracking-tight">Xvelte</span>
					</a>
				{/snippet}
			</Sidebar.MenuButton>
		</Sidebar.MenuItem>
	</Sidebar.Menu>
</Sidebar.Header>

<Sidebar.Content inert={collapsed} class="px-3 py-4">
	<nav aria-label={m.documentation()}>
		<Sidebar.Group class="p-0">
			<Sidebar.GroupLabel class="px-2.5 text-xs font-medium text-muted-foreground">{m.documentation()}</Sidebar.GroupLabel>
			<Sidebar.GroupContent>
				<Sidebar.Menu class="gap-1">
					<Sidebar.MenuItem>
						<Sidebar.MenuButton class="h-9 px-2.5" isActive={page.route.id === "/"} tooltipContent={m.home()}>
							{#snippet child({ props })}
								<a {...props} href={localizeHref("/")} aria-current={page.route.id === "/" ? "page" : undefined} onclick={closeMobile}>
									<HomeIcon aria-hidden="true" />
									<span>{m.home()}</span>
								</a>
							{/snippet}
						</Sidebar.MenuButton>
					</Sidebar.MenuItem>

					{#each products as product (product.id)}
						{const Icon = $derived(productIcons[product.id])}
						{const href = $derived(`/${product.id}`)}
						{const active = $derived(pathname === href || pathname.startsWith(href + "/"))}
						{const categories = $derived(product.id === "xvelte"
							? [
								{ ...xvelteComponents, title: m.docs_components() },
								{ ...xvelteAttachments, title: m.docs_attachments() },
								{ ...xvelteHooks, title: m.docs_hooks() },
								{ ...xvelteLocalization, title: m.docs_localization_api() }
							]
							: [{ ...tauriHooks, title: m.docs_hooks() }])}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton class="h-9 px-2.5" isActive={active} tooltipContent={product.name}>
								{#snippet child({ props })}
									<a {...props} href={localizeHref(href)} aria-current={pathname === href ? "page" : undefined} onclick={closeMobile}>
										<Icon aria-hidden="true" />
										<span>{product.name}</span>
									</a>
								{/snippet}
							</Sidebar.MenuButton>
							<Sidebar.MenuSub>
								{#each categories as category (category.href)}
									<Sidebar.MenuSubItem>
										<Sidebar.MenuSubButton
											href={localizeHref(category.href)}
											isActive={pathname === category.href}
											aria-current={pathname === category.href ? "page" : undefined}
											onclick={closeMobile}
										>
											{category.title}
										</Sidebar.MenuSubButton>
										<Sidebar.MenuSub>
											{#each category.pages as { href, name } (href)}
												<Sidebar.MenuSubItem>
													<Sidebar.MenuSubButton
														href={localizeHref(href)}
														isActive={pathname === href}
														aria-current={pathname === href ? "page" : undefined}
														onclick={closeMobile}
													>
														{name}
													</Sidebar.MenuSubButton>
												</Sidebar.MenuSubItem>
											{/each}
										</Sidebar.MenuSub>
									</Sidebar.MenuSubItem>
								{/each}
								{#if product.id === "xvelte-tauri"}
									<Sidebar.MenuSubItem>
											<Sidebar.MenuSubButton
												href={localizeHref("/xvelte-tauri/plugin")}
												isActive={pathname === "/xvelte-tauri/plugin" || pathname.startsWith("/xvelte-tauri/plugin/")}
												aria-current={pathname === "/xvelte-tauri/plugin" ? "page" : undefined}
												onclick={closeMobile}
											>
												<PlugIcon aria-hidden="true" />
												<span>{plugin.name}</span>
											</Sidebar.MenuSubButton>
										</Sidebar.MenuSubItem>
								{/if}
							</Sidebar.MenuSub>
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.GroupContent>
		</Sidebar.Group>
	</nav>
</Sidebar.Content>

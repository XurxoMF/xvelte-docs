<script lang="ts">
	import * as Sidebar from "@xurxomf/xvelte/components/sidebar";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const inbox = m.sidebar_inbox();
	Sidebar.setSidebarContext({ open: true });

	let query = $state("");
	let expanded = $state(true);
	let unread = $state(true);
</script>

<Sidebar.Root collapsible="none" style="--sidebar-width: min(100%, 16rem)">
	<Sidebar.Header>
		<Sidebar.Input bind:value={query} placeholder={m.sidebar_search()} aria-label={m.sidebar_search()} />
	</Sidebar.Header>
	<Sidebar.Separator decorative />
	<Sidebar.Content>
		<Sidebar.Group>
			<Sidebar.GroupLabel>{m.sidebar_workspace()}</Sidebar.GroupLabel>
			<Sidebar.GroupAction type="button" aria-label={m.sidebar_clear_search()} onclick={() => (query = "")}>
				×
			</Sidebar.GroupAction>
			<Sidebar.GroupContent>
				<Sidebar.Menu>
					{#if inbox.toLowerCase().includes(query.toLowerCase())}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton aria-expanded={expanded} onclick={() => (expanded = !expanded)}>
								{inbox}
							</Sidebar.MenuButton>
							{#if unread}
								<Sidebar.MenuBadge>
									<span aria-hidden="true">1</span>
									<span class="sr-only">{m.sidebar_unread()}</span>
								</Sidebar.MenuBadge>
								<Sidebar.MenuAction class="right-7" type="button" aria-label={m.sidebar_clear_unread()} onclick={() => (unread = false)}>
									✓
								</Sidebar.MenuAction>
							{/if}
							{#if expanded}
								<Sidebar.MenuSub>
									<Sidebar.MenuSubItem>
										<Sidebar.MenuSubButton href={"#" + id}>{m.sidebar_notes()}</Sidebar.MenuSubButton>
									</Sidebar.MenuSubItem>
								</Sidebar.MenuSub>
							{/if}
						</Sidebar.MenuItem>
					{/if}
				</Sidebar.Menu>
			</Sidebar.GroupContent>
		</Sidebar.Group>
	</Sidebar.Content>
	<Sidebar.Footer>
		<Typography.P {id}>{m.sidebar_team_notes()}</Typography.P>
	</Sidebar.Footer>
</Sidebar.Root>

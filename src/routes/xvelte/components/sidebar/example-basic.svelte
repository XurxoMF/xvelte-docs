<script lang="ts">
	import * as Sidebar from "@xurxomf/xvelte/components/sidebar";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import * as Tooltip from "@xurxomf/xvelte/components/tooltip";
	import { m } from "#lib/paraglide/messages.js";

	let page = $state("overview");
</script>

<Tooltip.Provider>
	<div class="h-52">
		<Sidebar.Provider class="relative overflow-hidden">
			<Sidebar.Root class="md:absolute">
				<Sidebar.Header>{m.sidebar_workspace()}</Sidebar.Header>
				<Sidebar.Content>
					<Sidebar.Menu>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton isActive={page === "overview"} onclick={() => (page = "overview")}>
								{m.scroll_area_overview()}
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton isActive={page === "projects"} onclick={() => (page = "projects")}>
								{m.sidebar_projects()}
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
					</Sidebar.Menu>
				</Sidebar.Content>
				<Sidebar.Footer>{m.sidebar_team()}</Sidebar.Footer>
				<Sidebar.Rail />
			</Sidebar.Root>
			<Sidebar.Inset role="region" aria-label={m.sidebar_workspace()}>
				<div class="flex items-center gap-2 p-2">
					<Sidebar.Trigger />
					<Typography.P>{page === "overview" ? m.scroll_area_overview() : m.sidebar_projects()}</Typography.P>
				</div>
			</Sidebar.Inset>
		</Sidebar.Provider>
	</div>
</Tooltip.Provider>

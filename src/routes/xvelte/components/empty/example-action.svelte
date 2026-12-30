<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Empty from "@xurxomf/xvelte/components/empty";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	let draft = $state(false);
</script>

{#if draft}
	<Typography.P role="status">{m.command_draft_created()}</Typography.P>
{:else}
	<Empty.Root>
		<Empty.Header>
			<Empty.Title>{m.empty_drafts_title()}</Empty.Title>
			<Empty.Description>{m.empty_drafts_detail()}</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<Button.Root onclick={() => (draft = true)}>{m.command_new_draft()}</Button.Root>
		</Empty.Content>
	</Empty.Root>
{/if}

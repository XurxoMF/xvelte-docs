<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as MessageScroller from "@xurxomf/xvelte/components/message-scroller";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const older = [m.message_scroller_draft(), m.message_scroller_feedback()];
	let messages = $state([
		m.message_notes_ready(),
		m.message_link_coming(),
		m.message_review(),
		m.message_scroller_checks(),
		m.message_scroller_published()
	]);
	let hasHistory = $state(true);

	function loadHistory() {
		messages = [...older, ...messages];
		hasHistory = false;
	}
</script>

<Button.Root size="sm" variant="outline" onclick={loadHistory} disabled={!hasHistory}>
	{m.message_scroller_load_history()}
</Button.Root>

<div class="mt-2 h-28">
	<MessageScroller.Provider defaultScrollPosition="start">
		<MessageScroller.Root>
			<MessageScroller.Viewport>
				<MessageScroller.Content class="gap-1">
					{#each messages as message (message)}
						<MessageScroller.Item messageId={message}>
							<Typography.P>{message}</Typography.P>
						</MessageScroller.Item>
					{/each}
				</MessageScroller.Content>
			</MessageScroller.Viewport>
		</MessageScroller.Root>
	</MessageScroller.Provider>
</div>

<script lang="ts">
	import * as Bubble from "@xurxomf/xvelte/components/bubble";
	import * as MessageScroller from "@xurxomf/xvelte/components/message-scroller";
	import { m } from "#lib/paraglide/messages.js";

	const messages = [
		m.message_notes_ready(),
		m.message_link_coming(),
		m.message_review(),
		m.message_scroller_checks(),
		m.message_scroller_published()
	];
</script>

<div class="h-36">
	<MessageScroller.Provider defaultScrollPosition="start">
		<MessageScroller.Root>
			<MessageScroller.Viewport>
				<MessageScroller.Content class="gap-2">
					{#each messages as message (message)}
						<MessageScroller.Item>
							<Bubble.Root variant="muted">
								<Bubble.Content>{message}</Bubble.Content>
							</Bubble.Root>
						</MessageScroller.Item>
					{/each}
				</MessageScroller.Content>
			</MessageScroller.Viewport>
			<MessageScroller.Button direction="start" />
			<MessageScroller.Button />
		</MessageScroller.Root>
	</MessageScroller.Provider>
</div>

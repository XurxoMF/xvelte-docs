<script lang="ts">
	import * as MessageScroller from "@xurxomf/xvelte/components/message-scroller";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const messages = [
		{ id: "draft", text: m.message_scroller_draft() },
		{ id: "review", text: m.message_review() },
		{ id: "checks", text: m.message_scroller_checks() },
		{ id: "publish", text: m.message_scroller_publish_request() },
		{ id: "published", text: m.message_scroller_published() },
		{ id: "notes", text: m.message_notes_ready() },
		{ id: "link", text: m.message_link_coming() }
	];
</script>

<div class="h-28">
	<MessageScroller.Provider defaultScrollPosition="last-anchor">
		<MessageScroller.Root>
			<MessageScroller.Viewport>
				<MessageScroller.Content class="gap-1">
					{#each messages as message (message.id)}
						<MessageScroller.Item messageId={message.id} scrollAnchor={message.id === "publish"}>
							<Typography.P>{message.text}</Typography.P>
						</MessageScroller.Item>
					{/each}
				</MessageScroller.Content>
			</MessageScroller.Viewport>
		</MessageScroller.Root>
	</MessageScroller.Provider>
</div>

<script lang="ts">
	import * as VideoPlayer from "@xurxomf/xvelte/components/video-player";
	import { m } from "#lib/paraglide/messages.js";
</script>

<VideoPlayer.Root
	src="/samples/pattern.mp4"
	captions={m.video_player_track()}
	poster="/samples/pattern.webp"
	class="min-w-0"
/>

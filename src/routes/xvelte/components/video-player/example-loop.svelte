<script lang="ts">
	import * as VideoPlayer from "@xurxomf/xvelte/components/video-player";
	import { m } from "#lib/paraglide/messages.js";
</script>

<div class="max-w-sm">
	<VideoPlayer.Root src="/samples/pattern.mp4" captions={m.video_player_track()} muted loop class="min-w-0" />
</div>

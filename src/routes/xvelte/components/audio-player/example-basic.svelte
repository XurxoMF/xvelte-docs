<script lang="ts">
	import * as AudioPlayer from "@xurxomf/xvelte/components/audio-player";
	import { m } from "#lib/paraglide/messages.js";
</script>

<AudioPlayer.Root src="/samples/tone.mp3" role="group" aria-label={m.audio_player_tone()} class="max-w-lg p-4">
	<div class="flex items-center gap-3">
		<AudioPlayer.PlayButton />
		<div class="grid min-w-0 flex-1 gap-2">
			<AudioPlayer.Slider />
			<AudioPlayer.Time />
		</div>
		<AudioPlayer.Volume />
	</div>
</AudioPlayer.Root>

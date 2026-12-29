<script lang="ts">
	import * as AudioPlayer from "@xurxomf/xvelte/components/audio-player";
	import { m } from "#lib/paraglide/messages.js";
</script>

<AudioPlayer.Root src="/samples/tone.mp3" role="group" aria-label={m.audio_player_tone()} class="flex w-fit items-center gap-3 p-3">
	<AudioPlayer.PlayButton />
	<AudioPlayer.Time />
</AudioPlayer.Root>

<script lang="ts">
	import * as AudioPlayer from "@xurxomf/xvelte/components/audio-player";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const titleId = $props.id();
</script>

<AudioPlayer.Root src="/samples/tone.mp3" role="group" aria-labelledby={titleId} class="max-w-lg p-4">
	<Typography.P id={titleId} class="mb-3">{m.audio_player_tone()}</Typography.P>
	<div class="flex items-center gap-3">
		<AudioPlayer.PlayButton />
		<div class="grid min-w-0 flex-1 gap-2">
			<AudioPlayer.Slider />
			<AudioPlayer.Time />
		</div>
		<AudioPlayer.Volume />
	</div>
</AudioPlayer.Root>

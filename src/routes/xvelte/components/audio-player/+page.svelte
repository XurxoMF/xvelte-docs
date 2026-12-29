<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleLabelled from "./example-labelled.svelte";
	import labelledSource from "./example-labelled.svelte?raw";
	import ExampleCompact from "./example-compact.svelte";
	import compactSource from "./example-compact.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as AudioPlayer from "@xurxomf/xvelte/components/audio-player";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};
</script>

<DocsArticle title="Audio Player" description={m.audio_player_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.audio_player_setup()}</Typography.P>
		<Typography.P>
			{m.docs_sample_audio()}
			<Typography.Link href="/samples/tone.mp3" download="tone.mp3">tone.mp3</Typography.Link>
		</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="labelled">{m.audio_player_labelled()}</Typography.H3>
			<Typography.P>{m.audio_player_labelled_detail()}</Typography.P>
			<DocsExample source={labelledSource} filename="example-labelled.svelte">
				<ExampleLabelled />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="compact">{m.audio_player_compact()}</Typography.H3>
			<Typography.P>{m.audio_player_compact_detail()}</Typography.P>
			<DocsExample source={compactSource} filename="example-compact.svelte">
				<ExampleCompact />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.audio_player_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "src", type: "string", fallback: "—", description: m.audio_player_prop_src() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="playbutton">PlayButton</Typography.H3>
			<Typography.P>{m.audio_player_play_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="playbutton"
				native={buttonAttributes}
				rows={[
					{ name: "variant", type: "Button.RootVariants", fallback: '"secondary"', description: m.audio_player_prop_play_variant() },
					{ name: "size", type: "Button.RootSizes", fallback: '"icon"', description: m.audio_player_prop_play_size() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="slider">Slider</Typography.H3>
			<Typography.P>{m.audio_player_slider_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="slider"
				native={divAttributes}
				rows={[
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="time">Time</Typography.H3>
			<Typography.P>{m.audio_player_time_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="time"
				native={spanAttributes}
				rows={[
					{ name: "ref", type: "HTMLSpanElement | null", fallback: "null", description: m.audio_player_prop_time_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="volume">Volume</Typography.H3>
			<Typography.P>{m.audio_player_volume_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="volume"
				native={buttonAttributes}
				rows={[
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

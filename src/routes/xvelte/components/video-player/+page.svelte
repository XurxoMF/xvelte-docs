<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleLoop from "./example-loop.svelte";
	import loopSource from "./example-loop.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as VideoPlayer from "@xurxomf/xvelte/components/video-player";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="Video Player" description={m.video_player_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.video_player_setup()}</Typography.P>
		<ul class="flex flex-wrap gap-3">
			<li><Typography.Link href="/samples/pattern.mp4" download>{m.video_player_sample_video()}</Typography.Link></li>
			<li><Typography.Link href={m.video_player_track()} download>{m.video_player_sample_captions()}</Typography.Link></li>
			<li><Typography.Link href="/samples/pattern.webp" download>{m.video_player_sample_poster()}</Typography.Link></li>
		</ul>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="loop">{m.video_player_loop()}</Typography.H3>
			<Typography.P>{m.video_player_loop_detail()}</Typography.P>
			<DocsExample source={loopSource} filename="example-loop.svelte">
				<ExampleLoop />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.video_player_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "src", type: "string", fallback: "—", description: m.video_player_prop_src() },
					{ name: "captions", type: "string", fallback: "—", description: m.video_player_prop_captions() },
					{ name: "poster", type: "string", fallback: "undefined", description: m.video_player_prop_poster() },
					{ name: "autoplay", type: "boolean", fallback: "false", description: m.video_player_prop_autoplay() },
					{ name: "loop", type: "boolean", fallback: "false", description: m.video_player_prop_loop() },
					{ name: "muted", type: "boolean", fallback: "false", description: m.video_player_prop_muted() },
					{ name: "class", type: "string", fallback: "undefined", description: m.video_player_prop_class() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

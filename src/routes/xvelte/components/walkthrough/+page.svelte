<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleCustom from "./example-custom.svelte";
	import customSource from "./example-custom.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Walkthrough from "@xurxomf/xvelte/components/walkthrough";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="Walkthrough" description={m.walkthrough_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.walkthrough_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="custom">{m.walkthrough_custom()}</Typography.H3>
			<Typography.P>{m.walkthrough_custom_detail()}</Typography.P>
			<DocsExample source={customSource} filename="example-custom.svelte">
				<ExampleCustom />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.walkthrough_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "steps", type: "Step[]", fallback: "—", description: m.walkthrough_prop_steps() },
					{ name: "open", type: "boolean", fallback: "false", description: m.walkthrough_prop_open() },
					{ name: "padding", type: "number", fallback: "0", description: m.walkthrough_prop_padding() },
					{ name: "showOverlay", type: "boolean", fallback: "true", description: m.walkthrough_prop_overlay() },
					{ name: "onComplete", type: "() => void", fallback: "undefined", description: m.walkthrough_prop_complete() },
					{ name: "children", type: "Snippet<[WalkthroughContext]>", fallback: "undefined", description: m.walkthrough_prop_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="step-api">Step</Typography.H3>
			<Typography.P>{m.walkthrough_step_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="step-api"
				rows={[
					{ name: "target", type: "string", fallback: "—", description: m.walkthrough_prop_target() },
					{ name: "title", type: "string", fallback: "—", description: m.walkthrough_prop_title() },
					{ name: "description", type: "string", fallback: "—", description: m.walkthrough_prop_description() },
					{ name: "position", type: '"top" | "bottom" | "left" | "right"', fallback: '"bottom"', description: m.walkthrough_prop_position() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="context">WalkthroughContext</Typography.H3>
			<Typography.P>{m.walkthrough_context_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="context"
				rows={[
					{ name: "isOpen", type: "boolean", fallback: "—", description: m.walkthrough_context_open() },
					{ name: "currentStepIndex", type: "number", fallback: "—", description: m.walkthrough_context_index() },
					{ name: "currentStep", type: "Step | undefined", fallback: "—", description: m.walkthrough_context_step() },
					{ name: "isLastStep", type: "boolean", fallback: "—", description: m.walkthrough_context_last() },
					{ name: "next()", type: "() => void", fallback: "—", description: m.walkthrough_context_next() },
					{ name: "prev()", type: "() => void", fallback: "—", description: m.walkthrough_context_prev() },
					{ name: "close()", type: "() => void", fallback: "—", description: m.walkthrough_context_close() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

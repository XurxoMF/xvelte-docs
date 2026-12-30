<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleLimits from "./example-limits.svelte";
	import limitsSource from "./example-limits.svelte?raw";
	import ExamplePage from "./example-page.svelte";
	import pageSource from "./example-page.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as FileDropZone from "@xurxomf/xvelte/components/file-drop-zone";',
		'<\/script>'
	].join("\n");

	const inputAttributes = {
		element: "<input>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes"
	};

	const labelAttributes = {
		element: "<label>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label#attributes"
	};

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const reasonSource = [
		'type FileRejectedReason =',
		'\t| "Maximum file size exceeded"',
		'\t| "File type not allowed"',
		'\t| "Maximum files uploaded";'
	].join("\n");
</script>

<DocsArticle title="File Drop Zone" description={m.file_drop_zone_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.file_drop_zone_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="limits">{m.file_drop_zone_limits()}</Typography.H3>
			<Typography.P>{m.file_drop_zone_limits_detail()}</Typography.P>
			<DocsExample source={limitsSource} filename="example-limits.svelte">
				<ExampleLimits />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="page">{m.file_drop_zone_page()}</Typography.H3>
			<Typography.P>{m.file_drop_zone_page_detail()}</Typography.P>
			<DocsExample source={pageSource} filename="example-page.svelte">
				<ExamplePage />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.file_drop_zone_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.file_drop_zone_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={inputAttributes}
				rows={[
					{ name: "onUpload", type: "(files: File[]) => Promise<void>", fallback: "—", description: m.file_drop_zone_prop_upload() },
					{ name: "onFileRejected", type: "(options: { reason: FileRejectedReason; file: File }) => void", fallback: "undefined", description: m.file_drop_zone_prop_reject() },
					{ name: "maxFiles", type: "number", fallback: "undefined", description: m.file_drop_zone_prop_max_files() },
					{ name: "fileCount", type: "number", fallback: "undefined", description: m.file_drop_zone_prop_count() },
					{ name: "maxFileSize", type: "number", fallback: "undefined", description: m.file_drop_zone_prop_size() },
					{ name: "capturePaste", type: "boolean", fallback: "false", description: m.file_drop_zone_prop_paste() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLInputElement | null", fallback: "null", description: m.docs_ref_input() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<Typography.P>{m.file_drop_zone_trigger_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="trigger"
				native={labelAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.file_drop_zone_prop_prompt() },
					{ name: "ref", type: "HTMLLabelElement | null", fallback: "null", description: m.docs_ref_label() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="drag-overlay">DragOverlay</Typography.H3>
			<Typography.P>{m.file_drop_zone_overlay_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="drag-overlay"
				native={divAttributes}
				rows={[
					{ name: "disabled", type: "boolean", fallback: "false", description: m.file_drop_zone_prop_overlay_disabled() },
					{ name: "portalProps", type: 'DragOverlayProps["portalProps"]', fallback: "undefined", description: m.file_drop_zone_prop_portal() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.file_drop_zone_prop_overlay_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="rejection">FileRejectedReason</Typography.H3>
			<Typography.P>{m.file_drop_zone_rejection_note()}</Typography.P>
			<DocsCodeBlock source={reasonSource} language="typescript" />
		</section>

		<section class="space-y-3">
			<Typography.H3 id="display-size">displaySize</Typography.H3>
			<Typography.P>{m.file_drop_zone_display_size()}</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="byte-units">BYTE / KILOBYTE / MEGABYTE / GIGABYTE</Typography.H3>
			<Typography.P>{m.file_drop_zone_bytes()}</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="accept-patterns">ACCEPT_IMAGE / ACCEPT_VIDEO / ACCEPT_AUDIO</Typography.H3>
			<Typography.P>{m.file_drop_zone_accept()}</Typography.P>
		</section>
	</section>
</DocsArticle>

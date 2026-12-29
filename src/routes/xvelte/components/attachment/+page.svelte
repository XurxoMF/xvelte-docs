<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleUploading from "./example-uploading.svelte";
	import uploadingSource from "./example-uploading.svelte?raw";
	import ExamplePreview from "./example-preview.svelte";
	import previewSource from "./example-preview.svelte?raw";
	import ExampleRemove from "./example-remove.svelte";
	import removeSource from "./example-remove.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Attachment from "@xurxomf/xvelte/components/attachment";',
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

<DocsArticle title="Attachment" description={m.attachment_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.attachment_setup()}</Typography.P>
		<Typography.P>
			{m.docs_sample_pattern()}
			<Typography.Link href="/samples/pattern.webp" download="pattern.webp">pattern.webp</Typography.Link>
		</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="uploading">{m.attachment_lifecycle()}</Typography.H3>
			<Typography.P>{m.attachment_lifecycle_detail()}</Typography.P>
			<DocsExample source={uploadingSource} filename="example-uploading.svelte">
				<ExampleUploading />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="preview">{m.attachment_preview()}</Typography.H3>
			<Typography.P>{m.attachment_preview_detail()}</Typography.P>
			<DocsExample source={previewSource} filename="example-preview.svelte">
				<ExamplePreview />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="remove">{m.attachment_remove()}</Typography.H3>
			<Typography.P>{m.attachment_remove_detail()}</Typography.P>
			<DocsExample source={removeSource} filename="example-remove.svelte">
				<ExampleRemove />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.attachment_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "state", type: "AttachmentState", fallback: '"done"', description: m.attachment_prop_state() },
					{ name: "size", type: "RootSizes", fallback: '"default"', description: m.attachment_prop_size() },
					{ name: "orientation", type: "RootOrientations", fallback: '"horizontal"', description: m.attachment_prop_orientation() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="media">Media</Typography.H3>
			<DocsPropsTable
				labelledBy="media"
				native={divAttributes}
				rows={[
					{ name: "variant", type: "MediaVariants", fallback: '"icon"', description: m.attachment_prop_media() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="action">Action</Typography.H3>
			<DocsPropsTable
				labelledBy="action"
				native={buttonAttributes}
				rows={[
					{ name: "variant", type: "Button.RootVariants", fallback: '"ghost"', description: m.attachment_prop_action_variant() },
					{ name: "size", type: "Button.RootSizes", fallback: '"icon-xs"', description: m.attachment_prop_action_size() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "child", type: 'TriggerProps["child"]', fallback: "undefined", description: m.attachment_prop_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLButtonElement | null", fallback: "null", description: m.attachment_prop_trigger_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content-actions-group">Content / Actions / Group</Typography.H3>
			<Typography.P>{m.attachment_wrappers()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="title-description">Title / Description</Typography.H3>
			<Typography.P>{m.attachment_text_parts()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: spanAttributes.element })}
				<Typography.Link href={spanAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="rootvariants-mediavariants">rootVariants / mediaVariants</Typography.H3>
			<Typography.P>{m.attachment_helpers()}</Typography.P>
		</section>
	</section>
</DocsArticle>

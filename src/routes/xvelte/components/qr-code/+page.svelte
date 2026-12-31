<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleEditable from "./example-editable.svelte";
	import editableSource from "./example-editable.svelte?raw";
	import ExampleLogo from "./example-logo.svelte";
	import logoSource from "./example-logo.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as QrCode from "@xurxomf/xvelte/components/qr-code";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="QR Code" description={m.qr_code_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.qr_code_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="editable">{m.qr_code_editable()}</Typography.H3>
			<Typography.P>{m.qr_code_editable_detail()}</Typography.P>
			<DocsExample source={editableSource} filename="example-editable.svelte">
				<ExampleEditable />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="logo">{m.qr_code_logo()}</Typography.H3>
			<Typography.P>{m.qr_code_logo_detail()}</Typography.P>
			<DocsExample source={logoSource} filename="example-logo.svelte">
				<ExampleLogo />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.qr_code_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.qr_code_prop_value() },
					{ name: "size", type: "number", fallback: "128", description: m.qr_code_prop_size() },
					{ name: "color", type: "string", fallback: '"#000000"', description: m.qr_code_prop_color() },
					{ name: "backgroundColor", type: "string", fallback: '"#FFFFFF"', description: m.qr_code_prop_background() },
					{ name: "errorCorrection", type: "ErrorCorrection", fallback: '"M"', description: m.qr_code_prop_correction() },
					{ name: "margin", type: "number", fallback: "2", description: m.qr_code_prop_margin() },
					{ name: "logo", type: "string | Snippet", fallback: "undefined", description: m.qr_code_prop_logo() },
					{ name: "logoSize", type: "number", fallback: "0.2", description: m.qr_code_prop_logo_size() },
					{ name: "class", type: "string", fallback: "undefined", description: m.qr_code_prop_class() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="error-correction">ErrorCorrection</Typography.H3>
			<Typography.P>{m.qr_code_correction_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>

<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleOpacity from "./example-opacity.svelte";
	import opacitySource from "./example-opacity.svelte?raw";
	import ExampleInput from "./example-input.svelte";
	import inputSource from "./example-input.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as ColorPicker from "@xurxomf/xvelte/components/color-picker";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const inputAttributes = {
		element: "<input>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes"
	};
</script>

<DocsArticle title="Color Picker" description={m.color_picker_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.color_picker_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="opacity">{m.color_picker_opacity()}</Typography.H3>
			<Typography.P>{m.color_picker_opacity_detail()}</Typography.P>
			<DocsExample source={opacitySource} filename="example-opacity.svelte">
				<ExampleOpacity />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="input">{m.color_picker_input()}</Typography.H3>
			<Typography.P>{m.color_picker_input_detail()}</Typography.P>
			<DocsExample source={inputSource} filename="example-input.svelte">
				<ExampleInput />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.color_picker_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: '"#000000"', description: m.color_picker_prop_value() },
					{ name: "allowOpacity", type: "boolean", fallback: "false", description: m.color_picker_prop_allow() },
					{ name: "defaultFormat", type: "ColorFormat", fallback: '"hex"', description: m.color_picker_prop_format() },
					{ name: "formats", type: "readonly ColorFormat[]", fallback: '["hex", "rgb", "hsl", "oklch"]', description: m.color_picker_prop_formats() },
					{ name: "children", type: "Snippet<[ColorPickerContext]>", fallback: "undefined", description: m.color_picker_prop_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="gradient-preview">Gradient / Preview</Typography.H3>
			<Typography.P>{m.color_picker_visual_parts()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: divAttributes.element })}
				<Typography.Link href={divAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="colorslider-opacityslider">ColorSlider / OpacitySlider</Typography.H3>
			<Typography.P>{m.color_picker_range_parts()}</Typography.P>
			<Typography.P>
				{m.docs_native_attributes({ element: inputAttributes.element })}
				<Typography.Link href={inputAttributes.href}>{m.docs_native_attributes_link()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="colorpickercontext">ColorPickerContext</Typography.H3>
			<Typography.P>{m.color_picker_context_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="colorpickercontext"
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.color_picker_ctx_draft() },
					{ name: "color", type: "string", fallback: "—", description: m.color_picker_ctx_color() },
					{ name: "format", type: "ColorFormat", fallback: "—", description: m.color_picker_ctx_format() },
					{ name: "formats", type: "readonly ColorFormat[]", fallback: "—", description: m.color_picker_ctx_formats() },
					{ name: "allowOpacity", type: "boolean", fallback: "—", description: m.color_picker_ctx_allow() },
					{ name: "hue / opacity", type: "number", fallback: "—", description: m.color_picker_ctx_numbers() },
					{ name: "channels", type: "Readonly<ColorChannels>", fallback: "—", description: m.color_picker_ctx_channels() },
					{ name: "opaqueColor", type: "string", fallback: "—", description: m.color_picker_ctx_opaque() },
					{ name: "setChannels", type: "(channels: Partial<ColorChannels>) => void", fallback: "—", description: m.color_picker_ctx_set_channels() },
					{ name: "setValue", type: "(value: string) => boolean", fallback: "—", description: m.color_picker_ctx_set_value() },
					{ name: "commitValue", type: "() => void", fallback: "—", description: m.color_picker_ctx_commit() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleGroups from "./example-groups.svelte";
	import groupsSource from "./example-groups.svelte?raw";
	import ExamplePaste from "./example-paste.svelte";
	import pasteSource from "./example-paste.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as InputOTP from "@xurxomf/xvelte/components/input-otp";',
		'<\/script>'
	].join("\n");

	const inputAttributes = {
		element: "<input>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes"
	};

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Input OTP" description={m.input_otp_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.input_otp_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="groups">{m.input_otp_groups()}</Typography.H3>
			<Typography.P>{m.input_otp_groups_detail()}</Typography.P>
			<DocsExample source={groupsSource} filename="example-groups.svelte">
				<ExampleGroups />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="paste">{m.input_otp_paste()}</Typography.H3>
			<Typography.P>{m.input_otp_paste_detail()}</Typography.P>
			<DocsExample source={pasteSource} filename="example-paste.svelte">
				<ExamplePaste />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.input_otp_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.input_otp_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={inputAttributes}
				rows={[
					{ name: "maxlength", type: "number", fallback: "—", description: m.input_otp_prop_length() },
					{ name: "value", type: "string", fallback: '""', description: m.input_otp_prop_value() },
					{ name: "onValueChange", type: "(value: string) => void", fallback: "undefined", description: m.input_otp_prop_change() },
					{ name: "onComplete", type: "(value: string) => void", fallback: "undefined", description: m.input_otp_prop_complete() },
					{ name: "pasteTransformer", type: "(text: string) => string", fallback: "undefined", description: m.input_otp_prop_transform() },
					{ name: "inputId", type: "string", fallback: "—", description: m.input_otp_prop_id() },
					{ name: "inputRef", type: "HTMLInputElement | null", fallback: "null", description: m.docs_ref_input() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.input_otp_prop_ref() },
					{ name: "children", type: 'RootProps["children"]', fallback: "—", description: m.input_otp_prop_children() },
					{ name: "textalign", type: '"left" | "center" | "right"', fallback: '"left"', description: m.input_otp_prop_align() },
					{ name: "pushPasswordManagerStrategy", type: '"increase-width" | "none"', fallback: '"increase-width"', description: m.input_otp_prop_password() },
				]}
			/>
			<Typography.P>
				{m.input_otp_bits_options()}
				<Typography.Link href="https://bits-ui.com/docs/components/pin-input#api-reference">Bits UI Pin Input</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group">Group</Typography.H3>
			<Typography.P>{m.input_otp_group_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="group"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="slot">Slot</Typography.H3>
			<Typography.P>{m.input_otp_slot_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="slot"
				native={divAttributes}
				rows={[
					{ name: "cell", type: 'SlotProps["cell"]', fallback: "—", description: m.input_otp_prop_cell() },
					{ name: "child", type: 'SlotProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="separator">Separator</Typography.H3>
			<Typography.P>{m.input_otp_separator_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="separator"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.input_otp_prop_separator_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>

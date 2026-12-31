<script lang="ts">
	import * as Sonner from "@xurxomf/xvelte/components/sonner";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleVariants from "./example-variants.svelte";
	import variantsSource from "./example-variants.svelte?raw";
	import ExampleCustom from "./example-custom.svelte";
	import customSource from "./example-custom.svelte?raw";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleAction from "./example-action.svelte";
	import actionSource from "./example-action.svelte?raw";
	import ExamplePromise from "./example-promise.svelte";
	import promiseSource from "./example-promise.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Sonner from "@xurxomf/xvelte/components/sonner";',
		'<\/script>',
		'',
		'<Sonner.Root />'
	].join("\n");

	const olAttributes = {
		element: "<ol>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol#attributes"
	};
</script>

<Sonner.Root containerAriaLabel={m.sonner_notifications()} closeButton closeButtonAriaLabel={m.xvelte_amber_fox_glide()} />

<DocsArticle title="Sonner" description={m.sonner_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.sonner_installation()}</Typography.H2>
		<Typography.P>{m.sonner_setup()}</Typography.P>
		<DocsCodeBlock source={importSource} language="svelte" />
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="variants">{m.sonner_variants()}</Typography.H3>
			<Typography.P>{m.sonner_variants_detail()}</Typography.P>
			<DocsExample source={variantsSource} filename="example-variants.svelte">
				<ExampleVariants />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="action">{m.sonner_action()}</Typography.H3>
			<Typography.P>{m.sonner_action_detail()}</Typography.P>
			<DocsExample source={actionSource} filename="example-action.svelte">
				<ExampleAction />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="promise">{m.sonner_promise()}</Typography.H3>
			<Typography.P>{m.sonner_promise_detail()}</Typography.P>
			<DocsExample source={promiseSource} filename="example-promise.svelte">
				<ExamplePromise />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="custom">{m.sonner_custom()}</Typography.H3>
			<Typography.P>{m.sonner_custom_detail()}</Typography.P>
			<DocsExample source={customSource} filename="example-custom.svelte">
				<ExampleCustom />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.sonner_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={olAttributes}
				rows={[
					{ name: "id", type: "string", fallback: "undefined", description: m.sonner_prop_toaster_id() },
					{ name: "position", type: 'RootProps["position"]', fallback: '"bottom-right"', description: m.sonner_prop_position() },
					{ name: "theme", type: '"light" | "dark" | "system"', fallback: "mode.current", description: m.sonner_prop_theme() },
					{ name: "duration", type: "number", fallback: "4000", description: m.sonner_prop_duration() },
					{ name: "visibleToasts", type: "number", fallback: "3", description: m.sonner_prop_visible() },
					{ name: "expand", type: "boolean", fallback: "false", description: m.sonner_prop_expand() },
					{ name: "gap", type: "number", fallback: "14", description: m.sonner_prop_gap() },
					{ name: "offset", type: 'RootProps["offset"]', fallback: '"24px"', description: m.sonner_prop_offset() },
					{ name: "mobileOffset", type: 'RootProps["mobileOffset"]', fallback: '"16px"', description: m.sonner_prop_mobile_offset() },
					{ name: "richColors", type: "boolean", fallback: "false", description: m.sonner_prop_rich() },
					{ name: "invert", type: "boolean", fallback: "false", description: m.sonner_prop_invert() },
					{ name: "closeButton", type: "boolean", fallback: "false", description: m.sonner_prop_close() },
					{ name: "toastOptions", type: 'RootProps["toastOptions"]', fallback: "—", description: m.sonner_prop_options() },
					{ name: "hotkey", type: "string[]", fallback: '["altKey", "KeyT"]', description: m.sonner_prop_hotkey() },
					{ name: "dir", type: '"ltr" | "rtl" | "auto"', fallback: '"auto"', description: m.sonner_prop_dir() },
					{ name: "swipeDirections", type: 'RootProps["swipeDirections"]', fallback: "—", description: m.sonner_prop_swipe() },
					{ name: "pauseWhenPageIsHidden", type: "boolean", fallback: "false", description: m.sonner_prop_pause() },
					{ name: "containerAriaLabel", type: "string", fallback: '"Notifications"', description: m.sonner_prop_aria() },
					{ name: "closeButtonAriaLabel", type: "string", fallback: '"Close toast"', description: m.sonner_prop_close_aria() },
					{ name: "successIcon / infoIcon / warningIcon / errorIcon / loadingIcon", type: "Snippet | null", fallback: "—", description: m.sonner_prop_icons() },
					{ name: "closeIcon", type: "Snippet | null", fallback: "—", description: m.sonner_prop_close_icon() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="toast">toast</Typography.H3>
			<Typography.P>{m.sonner_toast_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="toast"
				rows={[
					{ name: "toast / toast.message", type: "typeof toast.message", fallback: "—", description: m.sonner_fn_message() },
					{ name: "toast.success / toast.info / toast.warning / toast.error", type: "typeof toast.success", fallback: "—", description: m.sonner_fn_variant() },
					{ name: "toast.loading", type: "typeof toast.loading", fallback: "—", description: m.sonner_fn_loading() },
					{ name: "toast.promise", type: "typeof toast.promise", fallback: "—", description: m.sonner_fn_promise() },
					{ name: "toast.custom", type: "typeof toast.custom", fallback: "—", description: m.sonner_fn_custom() },
					{ name: "toast.dismiss", type: "(id?: string | number) => string | number | undefined", fallback: "—", description: m.sonner_fn_dismiss() },
					{ name: "toast.getActiveToasts", type: "typeof toast.getActiveToasts", fallback: "—", description: m.sonner_fn_active() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="toast-options">{m.sonner_options()}</Typography.H3>
			<Typography.P>{m.sonner_options_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>

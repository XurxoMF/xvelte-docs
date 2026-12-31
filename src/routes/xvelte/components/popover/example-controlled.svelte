<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Popover from "@xurxomf/xvelte/components/popover";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let open = $state(false);
	let name = $state("Ada");
</script>

<Popover.Root bind:open>
	<Popover.Trigger>
		{#snippet child({ props })}
			<Button.Root variant="outline" {...props}>{m.popover_edit_name()}</Button.Root>
		{/snippet}
	</Popover.Trigger>
	<Popover.Content align="start" aria-label={m.popover_edit_name()}>
		<Label.Root for={id}>{m.field_display_name()}</Label.Root>
		<Input.Root {id} bind:value={name} />
		<Button.Root size="sm" onclick={() => (open = false)}>{m.dialog_done()}</Button.Root>
	</Popover.Content>
</Popover.Root>
<Typography.P class="mt-2">{m.field_display_name()} {name}</Typography.P>

<script lang="ts">
	import * as Sheet from "@xurxomf/xvelte/components/sheet";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div {id}></div>

<Sheet.Root>
	<Sheet.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>{m.sheet_help_trigger()}</Button.Root>
		{/snippet}
	</Sheet.Trigger>
	<Sheet.Portal to={"#" + id}>
		<Sheet.Content side="left" portalProps={{ disabled: true }}>
			<Sheet.Header>
				<Sheet.Title>{m.sheet_help_title()}</Sheet.Title>
				<Sheet.Description>{m.sheet_help_detail()}</Sheet.Description>
			</Sheet.Header>
		</Sheet.Content>
	</Sheet.Portal>
</Sheet.Root>

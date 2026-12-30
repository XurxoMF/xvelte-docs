<script lang="ts">
	import * as Field from "@xurxomf/xvelte/components/field";
	import * as Input from "@xurxomf/xvelte/components/input";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<Field.Field>
	<Field.Label for={id}>{m.field_display_name()}</Field.Label>
	<Input.Root {id} aria-describedby={id + "-hint"} />
	<Field.Description id={id + "-hint"}>{m.field_display_name_detail()}</Field.Description>
</Field.Field>

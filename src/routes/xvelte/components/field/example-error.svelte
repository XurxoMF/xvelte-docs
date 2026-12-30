<script lang="ts">
	import * as Field from "@xurxomf/xvelte/components/field";
	import * as Input from "@xurxomf/xvelte/components/input";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let invalid = $state(true);
</script>

<Field.Field data-invalid={invalid}>
	<Field.Label for={id}>{m.field_email()}</Field.Label>
	<Input.Root
		{id}
		type="email"
		value="ada@"
		required
		oninput={(event) => (invalid = !event.currentTarget.validity.valid)}
		aria-invalid={invalid}
		aria-describedby={invalid ? id + "-error" : undefined}
	/>
	<Field.Error id={id + "-error"} errors={invalid ? [{ message: m.field_email_error() }] : []} />
</Field.Field>

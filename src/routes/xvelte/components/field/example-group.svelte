<script lang="ts">
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as Field from "@xurxomf/xvelte/components/field";
	import * as Input from "@xurxomf/xvelte/components/input";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<Field.Set>
	<Field.Legend>{m.field_contact()}</Field.Legend>
	<Field.Group>
		<Field.Field>
			<Field.Label for={id}>{m.field_email()}</Field.Label>
			<Input.Root {id} type="email" />
		</Field.Field>
		<Field.Separator decorative />
		<Field.Label>
			<Field.Field orientation="horizontal">
				<Checkbox.Root />
				<Field.Content>
					<Field.Title>{m.checkbox_updates()}</Field.Title>
					<Field.Description>{m.field_updates_detail()}</Field.Description>
				</Field.Content>
			</Field.Field>
		</Field.Label>
	</Field.Group>
</Field.Set>

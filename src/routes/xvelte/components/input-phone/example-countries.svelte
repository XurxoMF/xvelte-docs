<script lang="ts">
	import * as ButtonGroup from "@xurxomf/xvelte/components/button-group";
	import * as InputPhone from "@xurxomf/xvelte/components/input-phone";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<div class="max-w-sm space-y-2">
	<Label.Root for={id}>{m.input_phone_number()}</Label.Root>
	<InputPhone.Root defaultCountry="ES" allowedCountries={["ES", "PT", "FR"]}>
		<ButtonGroup.Root class="w-full">
			<InputPhone.CountrySelector />
			<InputPhone.Input {id} />
		</ButtonGroup.Root>
	</InputPhone.Root>
</div>

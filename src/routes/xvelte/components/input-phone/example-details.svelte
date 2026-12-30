<script lang="ts">
	import * as ButtonGroup from "@xurxomf/xvelte/components/button-group";
	import * as InputPhone from "@xurxomf/xvelte/components/input-phone";
	import * as Label from "@xurxomf/xvelte/components/label";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let details = $state<InputPhone.InputPhoneDetails | null>(null);
</script>

<div class="max-w-sm space-y-2">
	<Label.Root for={id}>{m.input_phone_number()}</Label.Root>
	<InputPhone.Root defaultCountry="US" bind:details>
		<ButtonGroup.Root class="w-full">
			<InputPhone.CountrySelector />
			<InputPhone.Input {id} />
		</ButtonGroup.Root>
	</InputPhone.Root>
	<Typography.P role="status">{details?.formatInternational ?? "—"}</Typography.P>
</div>

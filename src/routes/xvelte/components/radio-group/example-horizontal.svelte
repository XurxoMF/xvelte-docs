<script lang="ts">
	import * as RadioGroup from "@xurxomf/xvelte/components/radio-group";
	import * as Label from "@xurxomf/xvelte/components/label";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
</script>

<RadioGroup.Root
	value="email"
	orientation="horizontal"
	class="flex flex-wrap gap-5"
	aria-label={m.radio_group_channel()}
>
	<div class="flex items-center gap-2">
		<RadioGroup.Item id={id + "-email"} value="email" />
		<Label.Root for={id + "-email"}>{m.questionnaire_email()}</Label.Root>
	</div>
	<div class="flex items-center gap-2">
		<RadioGroup.Item id={id + "-sms"} value="sms" disabled />
		<Label.Root for={id + "-sms"}>{m.radio_group_sms()}</Label.Root>
	</div>
	<div class="flex items-center gap-2">
		<RadioGroup.Item id={id + "-chat"} value="chat" />
		<Label.Root for={id + "-chat"}>{m.questionnaire_chat()}</Label.Root>
	</div>
</RadioGroup.Root>

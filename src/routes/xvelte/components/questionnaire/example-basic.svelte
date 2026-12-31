<script lang="ts">
	import * as Questionnaire from "@xurxomf/xvelte/components/questionnaire";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const items = [{ name: "contact", required: true, choices: [{ value: "email" }, { value: "chat" }] }];
	let submitted = $state(false);
</script>

<Questionnaire.Root {items} onSubmit={(event) => {
	event.preventDefault();
	submitted = true;
}}>
	<Questionnaire.Progress />
	<Questionnaire.Item name="contact" required>
		<Questionnaire.Title>{m.questionnaire_contact()}</Questionnaire.Title>
		<Questionnaire.Description>{m.questionnaire_contact_detail()}</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="email">
				{m.questionnaire_email()}
				<Questionnaire.ChoiceDescription>{m.questionnaire_email_detail()}</Questionnaire.ChoiceDescription>
			</Questionnaire.Choice>
			<Questionnaire.Choice value="chat">{m.questionnaire_chat()}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>
	<Questionnaire.Actions>
		<Questionnaire.Submit />
	</Questionnaire.Actions>
</Questionnaire.Root>
<Typography.P class="mt-2" role="status">{submitted ? m.questionnaire_saved() : ""}</Typography.P>

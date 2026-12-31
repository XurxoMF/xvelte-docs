<script lang="ts">
	import * as Questionnaire from "@xurxomf/xvelte/components/questionnaire";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const items = [{ name: "notes" }, { name: "topic", required: true }];
	let submitted = $state(false);
</script>

<Questionnaire.Root {items} onSubmit={(event) => {
	event.preventDefault();
	submitted = true;
}}>
	<Questionnaire.Progress />
	<Questionnaire.Item name="notes">
		<Questionnaire.Title>{m.questionnaire_notes()}</Questionnaire.Title>
		<Questionnaire.Input aria-label={m.questionnaire_notes()} />
	</Questionnaire.Item>
	<Questionnaire.Item name="topic" required>
		<Questionnaire.Title>{m.questionnaire_topic()}</Questionnaire.Title>
		<Questionnaire.Input aria-label={m.questionnaire_topic()} />
		<Questionnaire.Error>{m.questionnaire_topic_error()}</Questionnaire.Error>
	</Questionnaire.Item>
	<Questionnaire.Actions>
		<Questionnaire.Previous />
		<Questionnaire.Skip />
		<Questionnaire.Next />
		<Questionnaire.Submit />
	</Questionnaire.Actions>
</Questionnaire.Root>
<Typography.P class="mt-2" role="status">{submitted ? m.questionnaire_saved() : ""}</Typography.P>

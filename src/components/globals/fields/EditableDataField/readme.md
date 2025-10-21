# Editable Data Field

This component provides a wrapper which is aimed at limiting
extraneous code when needing to apply inline editing (e.g. where
data is displayed and can be edited within a tooltip).

<a href="https://www.loom.com/share/c2da1b4ea1f54406aaa8961d53e3b0bf">
    <p>Watch Video Overview</p>
    <img style="max-width:300px;" src="https://cdn.loom.com/sessions/thumbnails/c2da1b4ea1f54406aaa8961d53e3b0bf-with-play.gif">
  </a>

# Examples

## Native Field
This is the simplest implementation and allows for minimal code
when dealing with basic text fields.

Note that if the handler throws an exception the error will display
directly within the tooltip.

```vue
<template>
    <editable-data-field
        label="Native Field"
        :value="value"
        :handler="handler"
        :rules="[
            v => !!v || 'Field is required',
        ]" />
</template>

<script>
import sleep from '@/helpers/sleep';
import EditableDataField from '@/components/globals/fields/EditableDataField';

export default {
    components: {
        EditableDataField
    },
    data() {
        return {
            value,
        };
    },
    methods: {
        async handler(data) {

            await sleep(3000);

            this.value = data?.input;
        },
    }
}
</script>
```

## Inline Fields & External Handler
This example overrides the default behavior and allows the consumer
to define inline fields from the parent along with complete external
control over the submission behavior.

This example also shows some misc prop usage.

```vue
<template>
    <editable-data-field
        :value="currentValue"
        :message="message"
        :open.sync="open"
        :loading="loading"
        hide-edit
        no-indent
        @submit="handleSubmit">
        <template #content>
            <v-text-field
                v-model="fieldOneValue"
                :rules="[
                    v => !!v || 'Field is required',
                ]"
                class="styled-field mb-3"
                label="Primary" />
            <v-select
                v-model="fieldTwoValue"
                :rules="[
                    v => !!v || 'Field is required',
                ]"
                class="styled-field"
                label="Secondary"
                :items="['One', 'Two']" />
        </template>
        <template #actions>
            <action-button
                v-clipboard:copy="currentValue"
                v-clipboard:success="() => $flash('Data copied to clipboard!')"
                size="15"
                icon="copy" />
        </template>
    </editable-data-field>
</template>

<script>
import sleep from '@/helpers/sleep';
import ActionButton from '@/components/globals/ActionButton';
import EditableDataField from '@/components/globals/fields/EditableDataField';

export default {
    components: {
        ActionButton,
        EditableDataField
    },
    data() {
        return {
            fieldOneValue: '',
            fieldTwoValue: '',
            currentValue: 'Initial value',
            open: false,
            message: '',
            loading: false
        };
    },
    methods: {
        async handleSubmit() {
            this.loading = true;

            await sleep(2000);

            this.loading = false;
            this.message = 'It worked!';
            this.currentValue = `${this.fieldOneValue} - ${this.fieldTwoValue}`;

            await sleep(2000);

            this.open = false;

            await sleep(300);

            this.message = '';
        },
    }
}
</script>
```

## Inline Field & Native Handler
This example shows how the native handler can still be used with
fields that are defined by the parent since the component itself
is still serving the form wrapper and button.

This component also shows how certain data field props can be passed down.

```vue
<template>
    <editable-data-field
        :value="value"
        :handler="handler"
        no-indent>
        <template #content>
            <v-text-field
                :rules="[
                    v => !!v || 'Field is required',
                ]"
                class="styled-field mb-3"
                label="Test" />
        </template>
        <template #actions>
            <action-button
                v-clipboard:copy="value"
                v-clipboard:success="() => $flash('Data copied to clipboard!')"
                size="15"
                icon="copy" />
        </template>
    </editable-data-field>
</template>

<script>
import sleep from '@/helpers/sleep';
import ActionButton from '@/components/globals/ActionButton';
import EditableDataField from '@/components/globals/fields/EditableDataField';

export default {
    components: {
        ActionButton,
        EditableDataField,
    },
    data() {
        return {
            value: 'Initial value'
            fieldValue: 'Initial value',
        };
    },
    methods: {
        async handler() {

            await sleep(3000);

            if (Math.random() < 0.5) {
                throw new Error('Something randomly happened!');
            }

            this.value = this.fieldValue;
        },
    }
};
</script>
```

## Complete External Control
The editable color field represents a very good example of
complete external control:
`./src/components/globals/fields/EditableColorField`
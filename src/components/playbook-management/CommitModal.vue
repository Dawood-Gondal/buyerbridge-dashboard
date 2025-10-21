<template>
    <styled-dialog
        :value="value"
        :width="600"
        @input="$emit('input', $event)">
        <h2 class="mb-2">
            Are you sure you want to commit budgets?
        </h2>
        <p class="mb-5">
            Whenever you updates budgets it's important to know that campaign spend is
            you're responsibility and BuyerBridge is not in any way liable for spend issues as outlined in our terms of service.
            Please ensure you've throughly reviewed the changes you're making before commiting them.
        </p>
        <template>
            <v-layout align-center>
                <div
                    class="layout align-center justify-center row">
                    <div class="flex text-center">
                        <v-checkbox
                            v-model="selected"
                            label="I understand I am responsible for these changes"
                            color="primary"
                            class="styled-checkbox justify-center" />
                    </div>
                </div>
            </v-layout>
            <div class="layout justify-center">
                <styled-button
                    :disabled="!selected"
                    class="mt-5">
                    COMMIT BUDGETS
                </styled-button>
            </div>
        </template>
        <template #actions>
            <a
                href="#"
                class="red--text"
                @click.prevent="$emit('input', false)">
                Cancel
            </a>
        </template>
    </styled-dialog>
</template>

<script>
    import StyledDialog from '@/components/globals/StyledDialog';
    import StyledButton from '@/components/globals/StyledButton';
    export default {
        components: {
            StyledDialog,
            StyledButton,
        },
        props: {
            value: {
                type: Boolean,
                required: true
            }
        },
        data() {
            return {
                selected: false,
            };
        },
        watch:{
            selected() {
                console.log(this.selected);
            }
        }
    };
</script>

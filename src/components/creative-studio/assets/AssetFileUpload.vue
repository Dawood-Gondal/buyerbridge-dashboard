<template>
    <file-upload
        :ref="reference"
        v-model="files"
        :input-id="reference"
        class="container d-flex width-100 height-100 clickable"
        :drop="true"
        :accept="accept"
        :disabled="disabled"
        @input-file="handleInputFile">
        <slot />
    </file-upload>
</template>

<script>
    import FileUpload from 'vue-upload-component';

    export default {
        components: {
            FileUpload
        },
        props: {
            accept: {
                type: String,
                default: undefined
            },
            disabled: {
                required: false,
                type: Boolean,
                default: false
            },
            reference: {
                required: true,
                type: String,
            }
        },
        data() {
            return {
                files: []
            };
        },
        methods: {
            handleInputFile() {
                this.$emit('files-changed', this.files);
            }
        }
    };
</script>

<style scoped>
.width-100 {
    width: 100%;
}
.height-100 {
    height: 100%;
}
</style>

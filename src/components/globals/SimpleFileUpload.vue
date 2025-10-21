<template>
    <div v-if="!uploadedFileUrl">
        <input
            type="file"
            @change="handleFileChange">
        <styled-button
            :loading="isUploading"
            :disabled="isInvalid"
            @click="handleUpload">
            Upload
        </styled-button>
        <div
            v-if="isInvalid"
            style="color: red;">
            <span
                v-for="(error, index) in errors"
                :key="index">
                {{ error }}
            </span>
        </div>
    </div>
    <div v-else>
        <span>{{ file.name }}</span>
        <action-button
            icon="close"
            @click="handleRemove" />
    </div>
</template>

<script>
    import StyledButton from '@/components/globals/StyledButton';
    import ActionButton from '@/components/globals/ActionButton';

    export default {
        components: {
            StyledButton,
            ActionButton
        },
        data() {
            return {
                file: null,
                uploadedFilePath: null,
                uploadedFileUrl: null,
                isUploading: false,
                errors: []
            };
        },
        computed: {
            isInvalid() {
                return (this.errors.length > 0 || this.file === null) ? true : false;
            }
        },
        methods: {
            handleFileChange(e) {
                if (! e.target.files.length) return;

                this.file = e.target?.files?.[0] || e.dataTransfer?.files[0];

                this.validate(this.file);
            },
            async handleUpload() {
                try {
                    this.isUploading = true;

                    const formData = new FormData();
                    formData.append('file', this.file);

                    const response = await this.$http.post('/files/upload', formData);

                    this.$flash(response.message, 'green');
                    this.uploadedFileUrl = response.data.url;
                    this.uploadedFilePath = response.data.path;
                    this.$emit('change', this.uploadedFileUrl);
                } catch(error) {
                    console.log('Error uploading file', error.response || error);
                } finally {
                    this.isUploading = false;
                }
            },
            async handleRemove() {
                // @todo delete code here
                await this.$http.post('files/delete', {
                    filePath: this.uploadedFilePath
                });
                this.file = null;
                this.uploadedFilePath = null;
                this.uploadedFileUrl = null;
                this.$emit('change', this.uploadedFileUrl);
            },
            async validate(file) {
                const url = window.URL.createObjectURL(file);
                const imgDimensions = await this.getImageSize(url);
                this.errors.splice(0, this.errors.length);

                if(imgDimensions.width != '1080' && imgDimensions != 1920) {
                    this.errors.push('Snapchat requires images overlays to be the following dimensions: 1080 x 1920');
                } else {
                    this.errors.splice(0, this.errors.length);
                }

            },
            getImageSize(url) {
                const img = new Image();

                const promise = new Promise((resolve, reject) => {
                    img.onload = () => {
                        const width  = img.naturalWidth;
                        const height = img.naturalHeight;

                        resolve({ width, height });
                    };

                    img.onerror = reject;
                });

                // Setting the source to call `onload`
                img.src = url;

                return promise;
            }
        }
    };
</script>
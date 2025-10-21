<template>
    <div>
        <button
            class="v-btn"
            @click="isOpen = true">
            Open creative studio
        </button>
        <div class="file-upload-box">
            <label for="json">Load previously generated design (This will override the current design):</label>
            <br>
            <input
                id="json"
                accept="application/JSON"
                type="file"
                @change="loadDesignerFromFile">
            <br>
            <b class="input-load-message">{{ inputLoadMessage }}</b>
        </div>
    </div>
</template>

<script>

    import { mapActions } from 'vuex';

    export default {

        data() {
            return {
                isOpen: false,
                inputLoadMessage: ''
            };
        },
        methods: {
            ...mapActions([
                'loadLayeredDesigner'
            ]),
            async loadDesignerFromFile(event) {
                if (!event?.target?.files[0]) {
                    return;
                }
                this.inputLoadMessage= 'Loading file...';
                try {

                    const jsonData = await this.getFileContent(event.target.files[0]);

                    this.loadLayeredDesigner(jsonData);
                    this.inputLoadMessage= 'File loaded correctly';
                } catch (error) {
                    console.error('Error loading file', error);
                    this.inputLoadMessage= 'Error loading file, try with another file';
                }

            },
            async getFileContent(file) {
                return new Promise((resolve, reject) => {
                    const fileReader = new FileReader();
                    fileReader.onload = event => resolve(event.target.result);
                    fileReader.onerror = error => reject(error);
                    fileReader.readAsText(file);
                });
            },
        }
    };
</script>

<style lang="scss" scoped>
.file-upload-box {
    padding: 10px;
    input {
        padding: 10px;
        padding-left: 0;
    }
}
</style>
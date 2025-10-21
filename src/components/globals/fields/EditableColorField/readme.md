# Editable Color Field
The implementation of the editable color field is very simple.
In line with BB standards, it assumes that the color is stored
as a HEX code and will, in turn, allow the user to view and manipulate
that color.

<a href="https://www.loom.com/share/1212ad2c965e431c999a74e23dadd9eb">
    <p>Watch Video Overview</p>
    <img style="max-width:300px;" src="https://cdn.loom.com/sessions/thumbnails/1212ad2c965e431c999a74e23dadd9eb-with-play.gif">
  </a>

```vue
<template>
    <editable-color-field
        label="Color Field"
        :value="color"
        :handler="handler" />
</template>


<script>
import sleep from '@/helpers/sleep';
import EditableColorField from '@/components/globals/fields/EditableColorField';

export default {
    components: {
        EditableColorField
    },
    data() {
        return {
            color: '#ff0000',
        };
    },
    methods: {
        async handler(color) {
            await sleep(3000);
            this.color = color;
        }
    }
};
```
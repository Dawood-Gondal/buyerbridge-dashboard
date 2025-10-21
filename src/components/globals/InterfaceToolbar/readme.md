This component has been designed to work with the `StyledInterface`
component in line with the following structure:

```vue
<template>
    <styled-interface
        no-padding>
        <template #interface-toolbar-external>
            <interface-toolbar>
                <template #section-date-range>
                    <date-range-picker-presets />
                </template>
                <template #section-channels>
                    <channel-selector-global />
                </template>
            </interface-toolbar>
        </template>
    </styled-interface>
</template>
```

The `InterfaceToolbar` component is unique in that it takes slots
prefixed with `section-` and dynamically wraps them into a new
structure made for toolbar fields that will ease design consistency.
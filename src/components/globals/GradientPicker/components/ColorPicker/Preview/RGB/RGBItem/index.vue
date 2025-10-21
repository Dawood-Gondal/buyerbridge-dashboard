<template>
    <div>
        <Input
            :value="inputValue"
            :type="type"
            :label="label"
            :on-focus="() => inProgress = true"
            :on-blur="onBlur"
            :in-progress="inProgress"
            classes="rgb"
            @input="onChangeHandler" />
    </div>
</template>

<script src="./script.js" />

<style scoped>

</style>

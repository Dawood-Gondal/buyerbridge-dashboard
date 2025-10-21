<template>
    <fragment>
        <RGBItem
            :value="red"
            type="number"
            label="R"
            :on-change="value => changeValue('red', value)" />
        <RGBItem
            :value="green"
            type="number"
            label="G"
            :on-change="value => changeValue('green', value)" />
        <RGBItem
            :value="blue"
            type="number"
            label="B"
            :on-change="value => changeValue('blue', value)" />
        <RGBItem
            :value="parseInt(alpha * 100, 10)"
            type="number"
            label="A"
            :on-change="value => changeValue('alpha', value)" />
    </fragment>
</template>

<script src="./script.js" />

<style scoped>

</style>

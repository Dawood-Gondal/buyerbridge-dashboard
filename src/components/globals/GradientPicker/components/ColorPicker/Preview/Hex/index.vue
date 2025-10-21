<template>
    <fragment>
        <Input
            :value="hexValue"
            label="HEX"
            :on-focus="() => inProgress = true"
            :on-blur="() => inProgress = false"
            :in-progress="inProgress"
            classes="hex"
            @input="changeHex" />
    </fragment>
</template>

<script src="./script.js" />

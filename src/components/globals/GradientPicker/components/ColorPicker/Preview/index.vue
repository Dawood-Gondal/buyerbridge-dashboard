<template>
    <div class="color-preview-area">
        <div class="input-group">
            <Hex
                :red="red"
                :green="green"
                :blue="blue"
                :update-color="updateColor" />
            <RGB
                :red="red"
                :green="green"
                :blue="blue"
                :alpha="alpha"
                :update-color="updateColor" />
        </div>
    </div>
</template>

<script src="./script.js" />

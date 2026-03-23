<template>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 20H3V5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    <path d="M21 7L13 14L9 10L3 15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    </svg>
</template>
  
<script>

    export default {
        name: "MenuIcon",
        props: {
            isActive: {
                type: Boolean,
                default: false
            },
            defaultColor: {
                type: String,
                default:`var(--color-white-fixed)`
            },
            activeColor: {
                type: String,
                default:`var(--color-primary)`
            }
            
        },
        components: {},
        //data() {},
        computed: {
            isTopMenu() {
                return this.$store.state.common.isTopMenu
            },
            themeColor() {
                return this.$store.state.common.themeColor
            },
        },
        created() {
            
        },
        methods: {}
        
    }
</script>
  
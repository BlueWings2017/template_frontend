<template>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    <path d="M18 18.5L12 12V3" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    <path d="M12 12H21" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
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
  
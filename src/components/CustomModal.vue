<style scoped>
.demo-modal{
    position: absolute;
    background-color: rgb(255 255 255);
    width: 50%;
    height: 15%;
    top: 20%;
    left: 25%;
    border: 2px solid #0000002b;
    border-radius: 15px;
    box-shadow: 6px 7px #00000094;
    text-align: center;
}
</style>
<template>
    <div class="demo-modal p-2" :style="displayModal">
                <p class="mt-2 m-auto">{{ props.message }}</p>
                <button class="btn btn-success mt-2" @click="reset">OK</button>
            </div>
</template>
<script setup>
import { useDataStore } from '@/stores/dataStores';
import { ref, watch } from 'vue';

const props = defineProps({
    reset : Function,
    message : String
})

const data = useDataStore()


const displayModal = ref("display : none ;")
const show = ()=>{
    displayModal.value = "display : block ; "
}
const reset = () => {
    props.reset();
    displayModal.value = 'display : none';
}

watch(()=> data.reset , ()=> { show()})
</script>
<style scoped>
 .card{
    cursor: pointer;
    height: 30em;
    border-radius: 0;
 }
 img{
    width: 100%;
    height: 100%;
    border-radius: 0;

 }
p{
    color: white;
    text-align: center;
    position: absolute;
    width: 100%;
    height: 100%;
    opacity: 80%;
    visibility: hidden;
}
p h1{
    position: relative;
    top: 50%;
}
.card:hover p{
    visibility: visible;
}
</style>
<template>
    <section class="categorise">
        <div class="row g-0">
            <div 
            v-for="categorise in data.categorises" 
            class="card col-12 col-lg-4 col-md-6 col-sm-12  border-0 p-0"
            @click="data.getCategorise(categorise.name)"
            >
                    <img :src=categorise.path class="card-img-top" alt="...">
                    <p class="bg-dark">
                        <h1>{{ categorise.name }}</h1>
                    </p>
            </div>
        </div>
    </section>
</template>
<script setup>
import { useDataStore } from '@/stores/dataStores';
const data = useDataStore()
</script>

<style scoped>
.poster{
    height: 30em;
    overflow: hidden;
    display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr ;
            grid-template-rows: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr ;

}
.sale{
    transform: rotate(-45deg);
    grid-row: 2/3;
    grid-column: 1/4;
    margin-left: -40%;
}
.shopbtn{

grid-row: 6/7;
grid-column: 2/4;
}
</style>
<template>
    <section class="poster w-100 bg-secondary" :style=background>
    
        <span v-if="sale" class="sale badge text-bg-warning fs-1">
             {{ sale }} %
            </span>

    
            <button class="btn btn-dark  shopbtn text-center">Shop Now</button>

            
        </section>
</template>
<script setup>
const poster = "../../public/images/pexels-janakukebal-6496459.jpg";
const background = `background-image: url(${poster});background-size:cover`;
const sale = "15";
</script>
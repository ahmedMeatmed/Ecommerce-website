<style>
  *{
    font-family: sans-serif;
  }
  
</style>
<template>
       <NavBar v-if="nav"/>
       <router-view />
</template>
<script setup>
import NavBar from './components/NavBar.vue';
import { computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useDataStore } from './stores/dataStores';
const data = useDataStore();

const route = useRoute()
const nav = computed(()=>{
  if(route.fullPath != "/" && route.fullPath != "/login" && route.fullPath != "/register"){
    return true;
  }else{
    return false;
  }
})
watch(
  ()=> route.path
  ,()=>{
    const attendedPath = route.path
    // console.log(attendedPath)
    if (route.path !== '/login' && route.path !== '/register' && route.path !== '/') {
      data.bridgedLogin(attendedPath);
    }
  }
  )

onMounted(()=>{
    data.getCategorises();

})
</script>


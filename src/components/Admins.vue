<template>
    <div class="container">
        <div class="card mt-2" v-for="admin in data.admins">
            <div class="card-body row">
                <h1 class="d-inline col-9">{{admin.userName}}</h1>
                <button 
                class="btn btn-danger col-2"
                @click="data.deleteAdmin(admin.id)"
                >
                    DELETE
                </button>
            </div>
        </div>
    </div>
    
</template>
<script setup>
import { useDataStore } from '@/stores/dataStores';
import { onMounted } from 'vue';

const data = useDataStore()
onMounted(()=>{
    data.getAdmins()
})
</script>
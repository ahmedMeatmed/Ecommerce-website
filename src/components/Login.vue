<script setup>
import { useDataStore } from '@/stores/dataStores';
import { computed,reactive,ref, watch } from 'vue';
import CustomModal from './CustomModal.vue';
const data = useDataStore();

const user = reactive({
    email:"",
    password:""
})
const login = ()=>{
    data.login(user);
}
const saveMessage = ""

</script>
<template>
    <div class="container-fluid">
        <div class="container h-100">
            <CustomModal 
            message="credentials not matched"
            :reset= "()=>0"
            />
            <form class="border w-50 m-auto p-2 mt-5 rounded-3" @submit.prevent="login">

                <h1 class="text-center">Login</h1>

                <div class="mb-3">
                    <label for="exampleInputEmail1" class="fw-semibold form-label">Email Address</label>
                    <input type="email" class="form-control" id="exampleInputEmail1" v-model="user.email" >
                </div>

                <div class="mb-3">
                    <label for="exampleInputPassword1" class="fw-semibold form-label">Password</label>
                    <input type="password" class="form-control" id="exampleInputPassword1" v-model="user.password">
                </div>

                <div class="mb-3 form-check">
                    <input type="checkbox" class="form-check-input" id="exampleCheck1">
                    <label class="form-check-label" for="exampleCheck1">Remember Me</label>
                </div>

                <h6>don't Have an account?
                    <router-link to="/register">Register</router-link>
                </h6>
                <button type="submit" class="btn btn-primary">Submit</button>

            </form>
        </div>
    </div>
</template>
<style scoped>
form{
    box-shadow: 10px 5px 5px #0000002b;
}

    </style>
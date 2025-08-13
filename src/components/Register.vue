<script setup>
import { useDataStore } from '@/stores/dataStores';
import { useValidationStore } from '@/stores/validationStore';
import { computed, onMounted, reactive, } from 'vue';
import { useRoute } from 'vue-router';
import CustomModal from './CustomModal.vue';
const type = defineProps({
    type : Number
})
const validation = useValidationStore();
const data = useDataStore();
const route = useRoute()

const form = reactive({
    id:null,
    userName:"",
    email:"",
    password:"",
    type : type.type
})

function resetForm(){
    form.id=null
    form.userName=""
    form.email=""
    form.password=""
}

const userNameValidation= computed(()=>{return (!validation.userName.test(form.userName) && form.userName)?   true :  0}) ;
const emailValidation= computed(()=>{return (!validation.email.test(form.email) && form.email)?   true :  0}) ;
const passwordValidation= computed(()=>{return (!validation.password.test(form.password) && form.password)?   true :  0}) ;

const handleSubmit = ()=>{
if(validation.userName.test(form.userName) && validation.email.test(form.email) && validation.password.test(form.password))
{
    if(!form.type){
        form.type = 0
    }

    data.uniqueUser(form);
}
}
</script>
<template>
    <div class="container-fluid">
        <div class="container h-100">
            <CustomModal
             :reset="resetForm" 
             message="user Saved Successfully"
             />
            <form class="border w-50 m-auto p-2 mt-5 rounded-3" @submit.prevent="handleSubmit">

                <h1 class="text-center">RegisterForm</h1>

                <div class="mb-3">
                    <label for="username" class="fw-semibold form-label">User Name </label>
                    <input type="text" class="form-control" id="username" v-model="form.userName">
                    <small v-if="userNameValidation" class="text-danger">username must be between 3-16 characters without consecutive dots or underscores</small>
                </div>

                <div class="mb-3">
                    <label for="exampleInputEmail1" class="fw-semibold form-label">Email Address</label>
                    <input type="email" class="form-control" id="exampleInputEmail1" v-model="form.email" >
                    <small v-if="emailValidation" class="text-danger">Please enter a valid email address (e.g., user@example.com)</small>

                </div>

                <div class="mb-3">
                    <label for="exampleInputPassword1" class="fw-semibold form-label">Password</label>
                    <input type="password" class="form-control" id="exampleInputPassword1" v-model="form.password">
                    <small v-if="passwordValidation" class="text-danger">Password must be at least 8 characters long & contain 'A,a,1'and one special character (@$!%*?&) </small>

                </div>

                <h6 v-if="route.fullPath == '/register'">
                    Already Have an account?
                    <router-link to="/login">Login</router-link>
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

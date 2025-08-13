import Register from "@/components/Register.vue";
import Login from "@/components/Login.vue";
import Home from "@/components/Home.vue";
import About from "@/components/About.vue";
import Contact from "@/components/Contact.vue";
import Products from "@/components/Products.vue";
import Product from "@/components/Product.vue";
import Dashboard from "@/components/Dashboard.vue";
import AddDealer from "@/components/AddDealer.vue";
import AddAdmin from "@/components/AddAdmin.vue";
import Admins from "@/components/Admins.vue";
import AddProduct from "@/components/AddProduct.vue";


const routes = [
    { path : '/' ,component: Login },
    { path : '/register' ,component: Register },
    { path : '/login' ,component: Login },
    { path : '/home' ,component: Home },
    { path : '/about' ,component: About },
    { path : '/contact' ,component: Contact },
    { path : '/dashboard' ,component: Dashboard },
    { path : '/addDealer' ,component: AddDealer },
    { path : '/addAdmin' ,component: AddAdmin },
    { path : '/addProduct' ,component: AddProduct },
    { path : '/admins' ,component: Admins },
    { path : '/:category/products' ,component: Products },
    { path : '/:category/:id' ,component: Product }
    
];


export default routes;

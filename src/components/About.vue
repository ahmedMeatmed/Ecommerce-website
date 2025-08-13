

  <style scoped>
    body {
      font-family: Arial, sans-serif;
      background: #f8f9fa;
    }
    .navbar-brand {
      font-weight: bold;
      color: #0d6efd !important;
    }
    .hero {
      background: linear-gradient(90deg, #e3f2fd, #ffffff);
      padding: 3rem 1rem;
      border-radius: 10px;
    }
    .story, .mission {
      background: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }
    .team img {
      border-radius: 50%;
      width: 120px;
      height: 120px;
      object-fit: cover;
    }
    
  </style>
<template>
    <div class="container-fluid p-0">
  <!-- Hero -->

<section class="hero container my-4 text-center">
    <h1 class="fw-bold">About Store</h1>
    <p class="lead text-muted">Your trusted online store for quality products and unbeatable deals.</p>
  </section>

  <!-- Story Section -->
  <section class="container my-4">
    <div class="story">
      <h2>Our Story</h2>
      <p>Founded in 2020, Store started as a small online shop selling local handmade goods. Over the years, we’ve grown into a full-fledged e-commerce platform offering thousands of products in electronics, fashion, home essentials, and more. Our journey has been fueled by one goal: making online shopping simple, fast, and enjoyable for everyone.</p>
    </div>
  </section>

  <!-- Mission Section -->
  <section class="container my-4">
    <div class="mission">
      <h2>Our Mission</h2>
      <p>At Store, we believe that shopping should be easy, affordable, and secure. That’s why we partner with trusted brands, offer competitive prices, and provide fast delivery nationwide. Our mission is to connect customers with the products they love while delivering exceptional customer service.</p>
    </div>
  </section>

  <!-- Team Section -->
  <section class="container my-5 text-center">
    <h2>Meet Our Team</h2>
    <div class="row g-4 mt-3 team">
      <div class="col-6 col-md-3">
        <img src="https://placehold.co/150/?" alt="Team Member 1">
        <h6 class="mt-2 mb-0">Sarah Johnson</h6>
        <small class="text-muted">Founder & CEO</small>
      </div>
      <div class="col-6 col-md-3">
        <img src="https://placehold.co/150/?" alt="Team Member 2">
        <h6 class="mt-2 mb-0">Mark Wilson</h6>
        <small class="text-muted">Head of Operations</small>
      </div>
      <div class="col-6 col-md-3">
        <img src="https://placehold.co/150/?" alt="Team Member 3">
        <h6 class="mt-2 mb-0">Emily Brown</h6>
        <small class="text-muted">Marketing Lead</small>
      </div>
      <div class="col-6 col-md-3">
        <img src="https://placehold.co/150/?" alt="Team Member 4">
        <h6 class="mt-2 mb-0">James Lee</h6>
        <small class="text-muted">Customer Support</small>
      </div>
    </div>
  </section>

  <!-- Footer -->
<Footer />
    </div>
  

</template>
<script setup>
import Footer from './Footer.vue';
</script>

  <style scoped>
    body {
      font-family: Arial, sans-serif;
      background: #f8f9fa;
    }
    .navbar-brand {
      font-weight: bold;
      color: #0d6efd !important;
    }
    .contact-card {
      background: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }
    iframe {
      border-radius: 10px;
    }
    footer {
      background: #0d6efd;
      color: white;
      padding: 1rem 0;
    }
  </style>
<template>

    <div class="container-fluid p-0">
  

  <!-- Page Title -->
  <section class="container text-center my-4">
    <h1 class="fw-bold">Contact Us</h1>
    <p class="text-muted">We’d love to hear from you! Get in touch with us for any queries or support.</p>
  </section>

  <!-- Contact Section -->
  <section class="container my-5">
    <div class="row g-4">
      
      <!-- Contact Form -->
      <div class="col-lg-6">
        <div class="contact-card">
          <h4 class="mb-3">Send Us a Message</h4>
          <form>
            <div class="mb-3">
              <label class="form-label">Your Name</label>
              <input type="text" class="form-control" placeholder="Enter your name">
            </div>
            <div class="mb-3">
              <label class="form-label">Your Email</label>
              <input type="email" class="form-control" placeholder="Enter your email">
            </div>
            <div class="mb-3">
              <label class="form-label">Subject</label>
              <input type="text" class="form-control" placeholder="Message subject">
            </div>
            <div class="mb-3">
              <label class="form-label">Message</label>
              <textarea class="form-control" rows="4" placeholder="Write your message"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>

      <!-- Contact Info -->
      <div class="col-lg-6">
        <div class="contact-card mb-4">
          <h4 class="mb-3">Our Store</h4>
          <p><strong>Address:</strong> 123 Market Street, Cairo, Egypt</p>
          <p><strong>Email:</strong> support@Store.com</p>
          <p><strong>Phone:</strong> +20 100 000 0000</p>
          <p><strong>Working Hours:</strong> Mon - Sat, 9:00 AM - 9:00 PM</p>
        </div>

        <!-- Google Map -->
        <iframe 
          src=
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.212199389772!2d31.2357113!3d30.0444196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14584112f8d6b4f1%3A0x4d0a0d8b91b9bdf8!2sCairo!5e0!3m2!1sen!2seg!4v1699999999999" 
          width="100%" height="250" style="border:0;"  loading="lazy">
        </iframe>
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

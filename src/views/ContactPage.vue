<template>
  <main class="min-h-screen bg-slate-50">
    <!-- Header -->
    <div class="bg-gradient-to-r from-primary via-emerald-600 to-secondary text-white py-16">
      <div class="section-container">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">Hubungi Kami</h1>
        <p class="text-xl text-emerald-50">Kami siap membantu Anda menemukan properti impian</p>
      </div>
    </div>

    <div class="section-container py-12">
      <div class="max-w-3xl mx-auto">
        <!-- Contact Info -->
        <div class="space-y-6">
          <div class="card p-6 flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
              <i class="fas fa-phone text-secondary text-xl"></i>
            </div>
            <div>
              <h3 class="font-bold text-slate-900 mb-2">Telepon</h3>
              <a href="tel:+6281234567890" class="text-slate-600 hover:text-primary">
                +62 812 3456 7890
              </a>
            </div>
          </div>

          <div class="card p-6 flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
              <i class="fas fa-envelope text-secondary text-xl"></i>
            </div>
            <div>
              <h3 class="font-bold text-slate-900 mb-2">Email</h3>
              <a href="mailto:info@company.com" class="text-slate-600 hover:text-primary">
                info@company.com
              </a>
            </div>
          </div>

          <div class="card p-6 flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
              <i class="fas fa-map-marker-alt text-secondary text-xl"></i>
            </div>
            <div>
              <h3 class="font-bold text-slate-900 mb-2">Alamat</h3>
              <p class="text-slate-600">
                Jakarta, Indonesia
              </p>
            </div>
          </div>

          <div class="card p-6 flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
              <i class="fas fa-clock text-secondary text-xl"></i>
            </div>
            <div>
              <h3 class="font-bold text-slate-900 mb-2">Jam Operasional</h3>
              <p class="text-slate-600">
                Senin - Jumat: 09:00 - 17:00<br />
                Sabtu: 09:00 - 14:00<br />
                Minggu: Tutup
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

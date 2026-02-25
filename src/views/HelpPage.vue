<template>
  <main class="min-h-screen bg-slate-50">
    <!-- Header -->
    <div class="bg-gradient-to-r from-primary via-emerald-600 to-secondary text-white py-16">
      <div class="section-container">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">Pusat Bantuan</h1>
        <p class="text-xl text-emerald-50">Temukan panduan dan jawaban seputar layanan serta proyek kami</p>
      </div>
    </div>

    <div class="section-container py-12">
      <!-- Search -->
      <div class="max-w-2xl mx-auto mb-12">
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari bantuan..."
            class="w-full px-6 py-4 rounded-full border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none pl-14"
          />
          <i class="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"></i>
        </div>
      </div>

      <!-- FAQ Categories -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div
          v-for="category in categories"
          :key="category.id"
          class="card p-6 text-center hover:shadow-xl transition-all cursor-pointer"
          @click="selectedCategory = category.id"
        >
          <div class="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
            <i :class="category.icon" class="text-3xl text-secondary"></i>
          </div>
          <h3 class="text-lg font-bold text-slate-900 mb-2">{{ category.title }}</h3>
          <p class="text-sm text-slate-600">{{ category.count }} artikel</p>
        </div>
      </div>

      <!-- FAQ List -->
      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl font-bold text-slate-900 mb-8">Pertanyaan Umum</h2>
        <div class="space-y-4">
          <div
            v-for="(faq, index) in filteredFaqs"
            :key="index"
            class="card overflow-hidden"
          >
            <button
              @click="toggleFaq(index)"
              class="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
            >
              <h3 class="text-lg font-semibold text-slate-900 pr-4">
                {{ faq.question }}
              </h3>
              <i
                :class="[
                  'fas transition-transform duration-300',
                  openFaq === index ? 'fa-chevron-up' : 'fa-chevron-down'
                ]"
              ></i>
            </button>
            <div
              v-show="openFaq === index"
              class="px-6 pb-6 text-slate-600"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Support -->
      <div class="max-w-4xl mx-auto mt-12 card p-8 text-center">
        <h3 class="text-2xl font-bold text-slate-900 mb-4">Masih Butuh Bantuan?</h3>
        <p class="text-slate-600 mb-6">
          Tim kami siap membantu Anda memilih layanan dan menyusun langkah awal proyek.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="mailto:support@companyprofile.com" class="btn-primary">
            <i class="fas fa-envelope"></i>
            Email Support
          </a>
          <router-link to="/contact" class="btn-secondary">
            <i class="fas fa-phone"></i>
            Hubungi Kami
          </router-link>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const selectedCategory = ref(null);
const openFaq = ref(0);

const categories = ref([
  { id: 1, title: 'Layanan', icon: 'fas fa-briefcase', count: 8 },
  { id: 2, title: 'Kerja Sama', icon: 'fas fa-handshake', count: 6 },
  { id: 3, title: 'Proyek', icon: 'fas fa-diagram-project', count: 5 },
  { id: 4, title: 'Implementasi', icon: 'fas fa-gears', count: 10 },
  { id: 5, title: 'Kontrak', icon: 'fas fa-file-signature', count: 7 },
  { id: 6, title: 'Lainnya', icon: 'fas fa-question-circle', count: 4 },
]);

const faqs = ref([
  {
    category: 1,
    question: 'Layanan apa yang paling cocok untuk kebutuhan perusahaan saya?',
    answer: 'Kami memulai dengan sesi discovery singkat untuk memahami tantangan bisnis Anda, lalu merekomendasikan layanan yang paling relevan.'
  },
  {
    category: 1,
    question: 'Apakah layanan bisa disesuaikan dengan kebutuhan internal tim?',
    answer: 'Bisa. Semua scope layanan kami bersifat fleksibel dan dapat disesuaikan dengan target, kapasitas tim, dan timeline perusahaan.'
  },
  {
    category: 2,
    question: 'Bagaimana proses memulai kerja sama?',
    answer: 'Proses dimulai dari konsultasi awal, penyusunan proposal, penyelarasan scope, lalu kickoff proyek setelah persetujuan.'
  },
  {
    category: 2,
    question: 'Apakah skema kerja sama bisa per proyek atau retainer?',
    answer: 'Ya, kami menyediakan dua skema: project-based untuk kebutuhan spesifik dan retainer untuk pendampingan berkelanjutan.'
  },
  {
    category: 3,
    question: 'Berapa lama durasi rata-rata sebuah proyek?',
    answer: 'Durasi tergantung ruang lingkup. Umumnya proyek berjalan 1-6 bulan dengan milestone dan evaluasi berkala.'
  },
  {
    category: 4,
    question: 'Bagaimana metode implementasi yang digunakan?',
    answer: 'Kami menggunakan pendekatan bertahap: assessment, perencanaan, eksekusi, monitoring, dan optimasi hasil.'
  },
  {
    category: 4,
    question: 'Apakah ada pendampingan setelah implementasi selesai?',
    answer: 'Ada. Kami menyediakan post-implementation support untuk memastikan adopsi berjalan baik dan KPI tercapai.'
  },
  {
    category: 5,
    question: 'Bagaimana pengaturan kontrak dan kerahasiaan data?',
    answer: 'Setiap kerja sama dilengkapi kontrak resmi serta NDA jika diperlukan untuk menjaga keamanan informasi perusahaan Anda.'
  },
]);

const filteredFaqs = computed(() => {
  let result = faqs.value;
  
  if (selectedCategory.value) {
    result = result.filter(faq => faq.category === selectedCategory.value);
  }
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(faq =>
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query)
    );
  }
  
  return result;
});

const toggleFaq = (index) => {
  openFaq.value = openFaq.value === index ? null : index;
};
</script>

<template>
  <section class="hero-shell relative overflow-hidden">
    <div class="hero-gradient absolute inset-0"></div>
    <div class="hero-soft-glow absolute inset-0"></div>

    <div class="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-10 md:px-8 lg:px-10">
      <div class="mb-6 flex items-center justify-between text-white md:mb-7">
        <p class="text-sm font-medium text-white/80">{{ sectionState.badge }}</p>
        <router-link
          :to="sectionState.secondaryButton.link"
          class="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur hover:bg-white/20"
        >
          <i class="fas fa-bars text-[10px]"></i>
          <span>{{ sectionState.secondaryButton.text }}</span>
        </router-link>
      </div>

      <div class="hero-panel rounded-[2rem] p-4 sm:p-5 md:p-6">
        <div class="grid items-center gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          <div class="hero-image-pill overflow-hidden rounded-[999px]">
            <img
              :src="sectionState.image"
              :alt="sectionState.imageTitle"
              class="h-full w-full object-cover"
            />
          </div>

          <div class="text-white">
            <p class="mb-2 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-100">
              {{ sectionState.highlight }}
            </p>
            <h1 class="text-4xl font-extrabold leading-[1.02] md:text-5xl lg:text-6xl">
              {{ sectionState.title }}
            </h1>
            <p class="mt-4 max-w-xl text-base leading-relaxed text-emerald-50/90 md:text-lg">
              {{ sectionState.subtitle }}
            </p>

            <div class="mt-6 flex flex-wrap gap-3">
              <router-link
                :to="sectionState.primaryButton.link"
                class="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-emerald-50"
              >
                {{ sectionState.primaryButton.text }}
              </router-link>
            </div>

            <div class="mt-5 flex flex-wrap gap-2">
              <div
                v-for="(attr, index) in sectionState.attributes"
                :key="index"
                class="rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/95 backdrop-blur"
              >
                {{ attr.value }} - {{ attr.label }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';

// Storage key untuk cache
const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

// Base/default values
const baseSection = {
  badge: 'Company Profile',
  title: 'Mendorong Pertumbuhan',
  highlight: 'Bisnis Profesional',
  subtitle: 'Kami membantu perusahaan membangun strategi, mengeksekusi proyek, dan mencapai hasil yang terukur.',
  primaryButton: { text: 'Lihat Layanan', link: '/#services' },
  secondaryButton: { text: 'Hubungi Tim Kami', link: '/contact' },
  image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1800&q=80',
  imageTitle: 'Kolaborasi Tim Profesional',
  attributes: [
    { value: '10+', label: 'Tahun Pengalaman' },
    { value: '150+', label: 'Klien Korporat' },
    { value: '98%', label: 'Kepuasan Klien' },
  ],
};

const sectionState = ref({ ...baseSection });

// Helper: get cached home data from localStorage
const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('Failed to read cached home data', error);
    return null;
  }
};

// Helper: parse JSON string or return object
const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch (err) {
      return null;
    }
  }
  return data;
};

// Helper: get item by tag from all data
const getItemByTag = (tag, allData) => {
  const section = allData?.[tag];
  if (!section) return [];
  const parseItem = (item) => parse(item) || {};
  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)];
};

// Apply content from props or cache
const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) ||
    cached ||
    {};

  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  // Get data from tags
  const badgeObj = getItemByTag('home_badge20', source)[0] || {};
  const mainObj = getItemByTag('home_main20', source)[0] || {};
  const primaryBtnObj = getItemByTag('home_buttonDaftar20', source)[0] || {};
  const secondaryBtnObj = getItemByTag('home_buttonKonsul20', source)[0] || {};
  const imageTitleObj = getItemByTag('home_image_title20', source)[0] || {};
  const atributObjs = getItemByTag('home_atribut20', source);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    highlight: getField(mainObj, 'highlight', 'subtitle') || baseSection.highlight,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    primaryButton: {
      text: getField(primaryBtnObj, 'title', 'text') || baseSection.primaryButton.text,
      link: getField(primaryBtnObj, 'link', 'url') || baseSection.primaryButton.link,
    },
    secondaryButton: {
      text: getField(secondaryBtnObj, 'title', 'text') || baseSection.secondaryButton.text,
      link: getField(secondaryBtnObj, 'link', 'url') || baseSection.secondaryButton.link,
    },
    image: getField(imageTitleObj, 'image', 'url') || baseSection.image,
    imageTitle: getField(imageTitleObj, 'title', 'text') || baseSection.imageTitle,
    attributes: atributObjs.length > 0
      ? atributObjs.map(attr => ({
          value: getField(attr, 'title', 'value'),
          label: getField(attr, 'content', 'label'),
        }))
      : baseSection.attributes,
  };
};

// Watch for pageData changes
watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

onMounted(() => {
  applyContentFromProps();
});
</script>

<style scoped>
.hero-shell {
  min-height: auto;
}

.hero-gradient {
  background:
    linear-gradient(120deg, #0f6f5f 0%, #2f7d5b 42%, #4da57b 74%, #86c9a9 100%);
}

.hero-soft-glow {
  background:
    radial-gradient(circle at 88% 10%, rgba(255, 255, 255, 0.22), transparent 35%),
    radial-gradient(circle at 8% 82%, rgba(255, 255, 255, 0.1), transparent 28%);
}

.hero-panel {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02));
  border: 1px solid rgba(255, 255, 255, 0.26);
  backdrop-filter: blur(3px);
}

.hero-image-pill {
  height: 230px;
}

@media (min-width: 768px) {
  .hero-image-pill {
    height: 320px;
  }
}

@media (min-width: 1024px) {
  .hero-image-pill {
    height: 390px;
  }
}
</style>

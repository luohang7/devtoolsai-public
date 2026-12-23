<script setup lang="ts">
import { siteConfig } from '@/config/site';

const props = withDefaults(defineProps<{
  placement: 'sidebar' | 'tool'
}>(), {});

const { t } = useI18n();
const adsEnabled = computed(() => siteConfig.enableAds);
const clientId = computed(() => siteConfig.adsenseClientId);
const slotId = computed(() => (props.placement === 'sidebar' ? 'sidebar-bottom' : 'tool-below-output'));

onMounted(() => {
  if (!adsEnabled.value || !clientId.value) {
    return;
  }
  try {
    const adsbygoogle = (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle ?? [];
    adsbygoogle.push({});
    (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle = adsbygoogle;
  }
  catch {
    // Ad blockers should not break the tool UI.
  }
});
</script>

<template>
  <aside
    v-if="adsEnabled"
    class="ad-slot"
    :class="`ad-slot--${placement}`"
    :data-ad-placement="slotId"
    :aria-label="t('common.sponsored')"
  >
    <div class="ad-slot__label">
      {{ t('common.sponsored') }}
    </div>
    <ins
      v-if="clientId"
      class="adsbygoogle"
      style="display:block"
      :data-ad-client="clientId"
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
    <div v-else class="ad-slot__promo">
      <strong>{{ t('common.proTips', { name: siteConfig.name }) }}</strong>
      <p>{{ t('common.proTipsBody') }}</p>
    </div>
  </aside>
</template>

<style scoped lang="less">
.ad-slot {
  width: 100%;
  margin: 16px 0 0;
  padding: 12px;
  border: 1px solid rgba(148, 163, 184, 0.35);
  border-radius: 12px;
  background: rgba(148, 163, 184, 0.08);
}

.ad-slot--sidebar {
  margin: 16px 12px 24px;
  width: auto;
}

.ad-slot--tool {
  max-width: 920px;
  margin: 24px auto 0;
}

.ad-slot__label {
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.55;
  margin-bottom: 8px;
}

.ad-slot__promo {
  font-size: 14px;
  line-height: 1.5;

  p {
    margin: 6px 0 0;
    opacity: 0.8;
  }
}
</style>

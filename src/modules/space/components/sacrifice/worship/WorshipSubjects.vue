<template>
  <van-popup :value="value" position="bottom" round close-on-popstate class="sacrifice-subject-picker" :aria-label="$t('供奉对象')" @input="$emit('input', $event)">
    <h2>{{ $t('供奉对象') }}</h2>
    <button type="button" class="subject-picker-close" :aria-label="$t('关闭')" @click="$emit('input', false)"><van-icon name="cross" aria-hidden="true" /></button>
    <button type="button" class="memorial-photo-option" :class="{ selected: !selectedId }" :aria-pressed="!selectedId" @click="$emit('select', '')">
      {{ $t('纪念照片') }}<van-icon v-if="!selectedId" name="success" aria-hidden="true" />
    </button>
    <van-tabs v-model="activeCategory" color="#825621" title-active-color="#825621">
      <van-tab v-for="category in categories" :key="category.id" :name="category.id" :title="$t(category.label)">
        <div class="subject-grid">
          <button v-for="item in categoryObjects(category.id)" :key="item.id" type="button" class="subject-card" :class="{ selected: selectedId === item.id }" :aria-pressed="selectedId === item.id" @click="$emit('select', item.id)">
            <img :src="item.image" alt="" loading="lazy" />
            <span>{{ item.name }}</span>
            <i v-if="selectedId === item.id" class="subject-check"><van-icon name="success" aria-hidden="true" /></i>
          </button>
        </div>
      </van-tab>
    </van-tabs>
  </van-popup>
</template>

<script>
import { categories, objects } from './catalog'

export default {
  name: 'WorshipSubjects',
  props: {
    value: Boolean,
    selectedId: { type: String, default: '' }
  },
  data () { return { categories, activeCategory: 'buddhist' } },
  watch: {
    value (visible) {
      const selected = objects.find(item => item.id === this.selectedId)
      if (visible && selected) this.activeCategory = selected.category
    }
  },
  methods: { categoryObjects (category) { return objects.filter(item => item.category === category) } }
}
</script>

<style lang="less">
@import "~@/config/config.less";
.sacrifice-subject-picker {
  max-height: 78%;
  background: @BG_WHITE;
  color: @FONT_SECOND_COLOR;
  padding-bottom: ~"max(16px, env(safe-area-inset-bottom))";
  h2 { margin: 20px 48px 16px 20px; font-size: 18px; font-weight: 500; }
  button { appearance: none; font: inherit; cursor: pointer; }
  button:focus-visible { outline: 2px solid @MAIN_THEME_COLOR; outline-offset: 2px; }
  button:active { opacity: .7; }
  .subject-picker-close { position: absolute; top: 10px; right: 8px; width: 44px; height: 44px; padding: 0; border: 0; background: transparent; color: #777; font-size: 20px; }
  .memorial-photo-option { display: flex; justify-content: space-between; align-items: center; width: ~"calc(100% - 32px)"; min-height: 44px; margin: 0 16px 12px; padding: 10px 12px; border: 1px solid @BORDER_COLOR_1; border-radius: 4px; background: @BG_GRAY2; color: @FONT_SECOND_COLOR; text-align: left; }
  .memorial-photo-option.selected { color: @MAIN_THEME_COLOR; border-color: @MAIN_THEME_COLOR; background: #faf6ee; }
  .subject-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding: 16px; }
  .subject-card { position: relative; padding: 0; overflow: hidden; border: 1px solid @BORDER_COLOR_1; border-radius: 4px; background: @BG_WHITE; color: @FONT_SECOND_COLOR; }
  .subject-card > img { display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: contain; background: #000; }
  .subject-card > span { display: flex; align-items: center; justify-content: center; min-height: 44px; padding: 8px 4px; font-size: 13px; }
  .subject-card.selected { border-color: @MAIN_THEME_COLOR; color: @MAIN_THEME_COLOR; }
  .subject-check { position: absolute; right: 0; top: 0; display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-bottom-left-radius: 4px; background: @MAIN_THEME_COLOR; color: white; }
}
</style>

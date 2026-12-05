<template>

</template>

<script>
  import {Link} from '@/config/utils'
    export default {
      name: "Home",
      created() {
        // 空白页解决 Android 微信中返回首页时页面重新创建的问题。
        // 本软件是独立祈福应用，App 打开直接进祈福场景，不再落纪念馆列表页。
        Link(`/prayer`,this.$route.query,true)
      }
    }
</script>

<style rel="stylesheet/less" lang="less" scoped>
  @import "~@/config/config.less";

</style>

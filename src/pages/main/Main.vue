<template>
    <suncaper-layout
            theme="dark"
            :logo="logo"
            :sidebar-list="sidebarList"
            :logout="logout"
    />
</template>

<script>
import {mapGetters} from 'vuex'
import Layout from '@/layouts/Layout'
import logo from '@/assets/images/logo.png'

export default {
  name: 'Main',
  data () {
    return {
      logo: {
        src: logo,
        alt: '电影管家',
        firstDes: '',
        secondDes: '电影管家系统'
      }
    }
  },
  computed: {
    ...mapGetters({
      getSidebarList: 'sidebar/getSidebarList'
    }),
    sidebarList () {
      return this.getSidebarList.main
    }
  },
  methods: {
    logout () {
    }
  },
  components: {
    'suncaper-layout': Layout
  }
}
</script>

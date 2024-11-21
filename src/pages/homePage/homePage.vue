<template>
  <div class="background">
      <el-button type="text" class="loginBtn" size="medium" @click="$router.push({path: '/login'})">登录</el-button>
      <el-button type="text" class="signInBtn" @click="$router.push({path: '/apply'})">注册</el-button>
      <el-button type="primary" class="btn" @click="goAsk">→直接查询电影相关信息</el-button>
  </div>
</template>

<script>
import {userLogin, userLogout} from '../../api/user'
import store from '../../store'

export default {
  name: 'homePage',
  data () {
    return {
      user: {
        userName: '',
        userPassword: ''
      }
    }
  },
  methods: {
    goAsk () {
      this.user.userName = '游客'
      this.user.userPassword = '123456'
      userLogout().then(res => {
        // 清除前端的用户
        store.dispatch('user/clearUserInfo')
        userLogin(this.user).then(res => {
          if (res.status && res.data !== null) {
            this.$router.push({path: '/main/first'})
          }
        })
      })
    }
  }
}
</script>

<style scoped>
.background{
    background-image: url("../../assets/images/img.png");
    width:100%;
    height:100%;
    position:fixed;
    background-size:100% 100%;
}
.loginBtn{
    position: relative;
    margin-top: 100px;
    margin-right: 300px;
}
</style>

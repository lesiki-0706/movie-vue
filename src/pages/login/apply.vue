<template>
    <div class="register-body">
        <div class="register-data">
            <div class="register-text">
                <h2>注册账号</h2>
            </div>
            <div class="formdata">
                <el-form :model="form" ref="form">
                    <el-form-item label="用户名" prop="username">
                        <el-input
                            v-model="form.username"
                            placeholder="请输入用户名"
                        ></el-input>
                    </el-form-item>
                    <el-form-item label="密码" prop="password">
                        <el-input
                            v-model="form.password"
                            clearable
                            placeholder="请输入密码"
                            show-password
                        ></el-input>
                    </el-form-item>
                    <el-form-item label="确认密码" prop="confirmPassword">
                        <el-input
                            v-model="form.confirmPassword"
                            clearable
                            placeholder="请确认密码"
                            show-password
                        ></el-input>
                    </el-form-item>
                </el-form>
            </div>
            <div class="butt">
                <el-button type="primary" @click="register">注册</el-button>
                <el-button class="shou" @click="goToLogin">已有账号？登录</el-button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
  name: 'apply',
  data () {
    return {
      form: {
        username: '',
        password: '',
        confirmPassword: ''
      }
    }
  },
  methods: {
    register () {
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (this.form.password === this.form.confirmPassword) {
            console.log('注册表单已提交:', this.form)
            // 发送注册请求
          } else {
            this.$message.error('两次输入的密码不一致')
          }
        } else {
          this.$message.warning('请完整填写注册信息')
        }
      })
    },
    goToLogin () {
      if (this.$route.path !== '/Login') {
        this.$router.push({ path: '/Login' })
      }
    }
  }
}
</script>

<style scoped>
.register-body {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-image: url("../../assets/images/movie1.jpg");
}

.register-data {
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
    width: 500px;
}

.register-text {
    text-align: center;
    margin-bottom: 20px;
}

.butt {
    text-align: center;
    margin-top: 20px;
}

.shou {
    cursor: pointer;
    color: #409EFF;
    margin-left: 10px;
}
</style>

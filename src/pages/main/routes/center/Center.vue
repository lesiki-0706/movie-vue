<template>
    <div class="container">
        <header>
            <h1>个人中心</h1>
            <el-button @click="openDialog" type="primary">修改个人信息</el-button>
        </header>

        <!-- 搜索框 -->
        <el-input
            placeholder="根据Id、电影名、类型查询"
            v-model="inputVal"
            @keyup.enter.native="Search_table"
            clearable
        ></el-input>

        <!-- 电影列表 -->
        <el-table :data="paginatedData" style="width: 100%">
            <el-table-column prop="id" label="ID" width="180">
                <template slot-scope="scope">
                    <div>{{ scope.row.movieId }}</div>
                </template>
            </el-table-column>
            <el-table-column prop="name" label="电影名" width="180">
                <template slot-scope="scope">
                    <div>{{ scope.row.movieName }}</div>
                </template>
            </el-table-column>
            <el-table-column prop="type" label="电影类型">
                <template slot-scope="scope">
                    <div>{{ scope.row.movieType }}</div>
                </template>
            </el-table-column>
            <el-table-column prop="content" label="电影导演">
                <template slot-scope="scope">
                    <div>{{ scope.row.movieDirector }}</div>
                </template>
            </el-table-column>
            <el-table-column prop="content" label="国家">
                <template slot-scope="scope">
                    <div>{{ scope.row.movieNation }}</div>
                </template>
            </el-table-column>
            <el-table-column prop="content" label="语言">
                <template slot-scope="scope">
                    <div>{{ scope.row.movieLanguage }}</div>
                </template>
            </el-table-column>
            <el-table-column label="操作" width="150">
                <template slot-scope="scope">
                    <el-button type="text" @click="cancelFavourite(scope.row.movieId)">取消收藏</el-button>
                </template>
            </el-table-column>
        </el-table>

        <!-- 分页组件 -->
        <el-pagination
            :current-page="currentPage"
            :page-size="pageSize"
            :total="filteredData.length"
            layout="total, prev, pager, next, jumper"
            @current-change="handlePageChange"
        ></el-pagination>

        <!-- 修改用户信息弹窗 -->
        <el-dialog
            title="编辑用户信息"
            :visible.sync="dialogVisible"
            @close="resetForm"
        >
            <el-form :label-width="formLabelWidth">
                <el-form-item label="用户ID">
                    <el-input v-model="userInfo.userChangeId" disabled></el-input>
                </el-form-item>

                <el-form-item label="用户名">
                    <el-input v-model="userInfo.userName" placeholder="请输入用户名"></el-input>
                </el-form-item>

                <el-form-item label="密码">
                    <el-input v-model="userInfo.userPassword" placeholder="请输入密码" type="password"></el-input>
                </el-form-item>
            </el-form>

            <div slot="footer" class="dialog-footer">
                <el-button @click="resetForm">取消</el-button>
                <el-button type="primary" @click="saveUserInfo">保存</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { getFavouriteMovies, deleteFavouriteMovie } from '../../../../api/favouriteMovie'
import {mapGetters} from 'vuex'
import {editUser} from '../../../../api/user'

export default {
  data () {
    return {
      inputVal: '', // 搜索框的值
      currentPage: 1, // 当前页
      pageSize: 5, // 每页显示的记录数
      userId: 1, // 假设当前用户 ID 为 1
      movies: [], // 收藏的电影列
      dialogVisible: false, // 弹窗显示状态
      userInfo: {
        userChangeId: '',
        userName: '',
        userPassword: ''
      },
      formLabelWidth: '80px' // 表单标签宽度
    }
  },
  computed: {
    ...mapGetters({
      userId: 'user/getUserId'
    }),
    filteredData () {
      const query = this.inputVal.trim().toLowerCase()
      if (!Array.isArray(this.movies) || this.movies.length === 0) return [] // 确保数据有效
      return this.movies.filter(item => {
        return (
          !query ||
                    (item.movieId && item.movieId.toString().includes(query)) ||
                    (item.movieName && item.movieName.toLowerCase().includes(query)) ||
                    (item.movieType && item.movieType.toLowerCase().includes(query))
        )
      })
    },
    paginatedData () {
      const start = (this.currentPage - 1) * this.pageSize
      const end = this.currentPage * this.pageSize
      return Array.isArray(this.filteredData) ? this.filteredData.slice(start, end) : [] // 确保处理结果是数组
    }
  },
  methods: {
    fetchMovies () {
      // 使用计算属性获取的 this.userId
      getFavouriteMovies(this.userId)
        .then(response => {
          console.log('Fetched data:', response.data) // 打印返回的数据
          if (response.data && Array.isArray(response.data)) {
            this.movies = response.data
          } else {
            this.movies = [] // 确保即使数据格式不对，this.movies 也会是一个空数组
          }
        })
        .catch(error => {
          console.error('Failed to fetch movies:', error)
          this.movies = [] // 出错时也确保清空列表
        })
    },

    cancelFavourite (movieId) {
      if (!movieId) {
        this.$message.error('无效的电影ID')
        return
      }
      // 使用计算属性获取的 this.userId
      deleteFavouriteMovie(this.userId, movieId)
        .then(() => {
          this.$message.success('取消收藏成功')
          this.fetchMovies() // 刷新收藏列表
        })
        .catch(error => {
          console.error('Failed to delete movie:', error)
        })
    },

    Search_table () {
      this.currentPage = 1 // 搜索时重置页码
      this.fetchMovies() // 刷新数据
    },

    handlePageChange (page) {
      this.currentPage = page
    },

    openDialog () {
      // 打开弹窗时加载用户信息
      this.userInfo.userChangeId = this.userId || '' // 从 Vuex 中加载当前用户 ID
      // 模拟加载其他用户信息，可以通过接口获取
      this.userInfo.userName = localStorage.getItem('userName') || ''
      this.userInfo.userPassword = '' // 密码默认不显示，需重新输入
      this.dialogVisible = true
    },

    resetForm () {
      // 重置表单
      this.userInfo = {
        userChangeId: '',
        userName: '',
        userPassword: ''
      }
      this.dialogVisible = false
    },

    async saveUserInfo () {
      try {
        // 调用 API 编辑用户信息
        const response = await editUser({
          userId: this.userInfo.userChangeId,
          userName: this.userInfo.userName,
          userPassword: this.userInfo.userPassword
        })

        if (response) {
          this.$message.success('用户信息已保存')
          this.dialogVisible = false
        } else {
          this.$message.error('保存失败：用户名可能已存在')
        }
      } catch (error) {
        console.error('保存用户信息失败', error)
        this.$message.error('保存失败：服务器异常')
      }
    }
  },

  created () {
    this.fetchMovies() // 初始化时加载数据
  }
}
</script>

<style scoped>
@import "../../../../assets/styles/center.css";
</style>

<template>
    <div class="container">
        <header>
            <h1>个人中心</h1>
            <div class="settings">
                <el-button type="text" @click="dialogVisible = true">修改个人信息</el-button>
            </div>
        </header>

        <div class="stats">
            <div>
                <p>用户名: {{ username }}</p>
            </div>
        </div>

        <!-- 输入框：根据ID或其他字段搜索 -->
        <el-input
            placeholder="根据Id、电影名、类型查询"
            v-model="inputVal"
            @keyup.enter.native="Search_table"
            clearable
        ></el-input>

        <!-- 表格部分 -->
        <el-table :data="paginatedData" style="width: 100%">
            <el-table-column prop="id" label="ID" width="180"></el-table-column>
            <el-table-column prop="name" label="电影名" width="180"></el-table-column>
            <el-table-column
                prop="picture"
                label="电影海报"
                fit="contain"
                width="200px"
                height="150px"
            >
                <template slot-scope="scope">
                    <el-image :src="scope.row.picture" alt="电影海报" fit="contain" />
                </template>
            </el-table-column>
            <el-table-column prop="type" label="电影类型"></el-table-column>
            <el-table-column prop="content" label="电影简介"></el-table-column>
            <el-table-column label="操作" prop="do">
                <template slot-scope="scope">
                    <el-button size="16px" type="text" @click="handleEdit(scope.$index, scope.row)">
                        取消收藏
                    </el-button>
                </template>
            </el-table-column>
        </el-table>

        <!-- 分页部分 -->
        <el-pagination
            :current-page="currentPage"
            :page-size="pageSize"
            :total="filteredData.length"
            layout="total, prev, pager, next, jumper"
            @current-change="handlePageChange"
        ></el-pagination>

        <!-- 修改信息的弹窗 -->
        <el-dialog title="修改个人信息" :visible.sync="dialogVisible" width="30%" :before-close="handleClose">
      <span>
        <el-form ref="form" :model="form" label-width="80px">
          <el-form-item label="用户名">
            <el-input v-model="form.name"></el-input>
          </el-form-item>
          <el-form-item label="用户密码">
            <el-input type="password" v-model="form.password"></el-input>
          </el-form-item>
        </el-form>
      </span>
            <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveUserInfo">确定</el-button>
      </span>
        </el-dialog>
    </div>
</template>

<script>
export default {
  name: 'Center',
  data () {
    return {
      username: '007',
      inputVal: '', // 搜索框的值
      currentPage: 1, // 当前页
      pageSize: 4, // 每页显示的记录数
      tableData: [
        {
          id: 1,
          name: '电影1',
          picture: require('../../../../assets/images/bg.jpg'),
          content: '电影1简介',
          type: '动作'
        },
        {
          id: 2,
          name: '电影2',
          picture: require('../../../../assets/images/bg.jpg'),
          content: '电影2简介',
          type: '喜剧'
        },
        {
          id: 3,
          name: '电影3',
          picture: require('../../../../assets/images/bg.jpg'),
          content: '电影3简介',
          type: '科幻'
        },
        {
          id: 4,
          name: '电影4',
          picture: require('../../../../assets/images/bg.jpg'),
          content: '电影4简介',
          type: '剧情'
        },
        {
          id: 5,
          name: '电影5',
          picture: require('../../../../assets/images/bg.jpg'),
          content: '电影5简介',
          type: '冒险'
        },
        {
          id: 6,
          name: '电影6',
          picture: require('../../../../assets/images/bg.jpg'),
          content: '电影6简介',
          type: '悬疑'
        },
        {
          id: 7,
          name: '电影7',
          picture: require('../../../../assets/images/bg.jpg'),
          content: '电影7简介',
          type: '恐怖'
        },
        {
          id: 8,
          name: '电影8',
          picture: require('../../../../assets/images/bg.jpg'),
          content: '电影8简介',
          type: '纪录片'
        }
      ],
      form: {
        name: '',
        password: ''
      },
      dialogVisible: false
    }
  },
  computed: {
    // 根据当前页和每页显示的数据量来切割数据
    paginatedData () {
      const start = (this.currentPage - 1) * this.pageSize
      const end = this.currentPage * this.pageSize
      return this.filteredData.slice(start, end)
    },
    // 过滤后的数据
    filteredData () {
      const query = this.inputVal.trim().toLowerCase()
      return this.tableData.filter(item => {
        return (
          !query ||
                    item.id.toString().includes(query) ||
                    item.name.toLowerCase().includes(query) ||
                    item.type.toLowerCase().includes(query)
        )
      })
    }
  },
  methods: {
    // 搜索功能
    Search_table () {
      this.currentPage = 1 // 每次搜索时，重置为第一页
    },
    // 弹窗关闭的回调
    handleClose (done) {
      this.$confirm('确认关闭？')
        .then(() => {
          done()
        })
        .catch(() => {})
    },
    // 保存修改的用户信息
    saveUserInfo () {
      console.log('保存修改的个人信息:', this.form)
      this.dialogVisible = false
    },
    // 分页处理
    handlePageChange (page) {
      this.currentPage = page
    },
    // 取消收藏操作
    handleEdit (index, row) {
      console.log(`取消收藏: ${row.name}`)
    }
  }
}
</script>

<style scoped>
@import "../../../../assets/styles/center.css";
</style>

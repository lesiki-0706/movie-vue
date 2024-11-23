<template>
    <div class="movieInfo" :data="movie">
        <div class="input-area" style="margin-bottom: 50px">
            <el-input
                v-model="textarea1"
                placeholder="请输入您的问题..."
                @keyup.enter.native="sendMessageOne"
                class="input-field"
                :style="{ maxWidth: 'calc(100% - 100px)' }"
            ></el-input>
            <el-button type="primary" @click="sendMessageOne">发送</el-button>
        </div>
        <div v-if="!ask">
            <div class="block">
                <el-col :span="4"><p style="color: #FFFFFF">.</p></el-col>
                <el-col :span="16">
                    <span class="demonstration">猜你喜欢</span>
                    <el-carousel ref="carousel"
                                 class="carousel-first"
                                 trigger="hover"
                                 :interval="3000"
                                 height="25rem"
                                 type="card"
                                 arrow="always">
                        <el-carousel-item v-for="item in 4" :key="item">
                            <h3 class="small">{{ item }}</h3>
                        </el-carousel-item>
                    </el-carousel>
                    <span class="demonstration">评分最高</span>
                    <el-carousel ref="carousel"
                                 class="carousel-first"
                                 trigger="hover"
                                 :interval="3000"
                                 height="25rem"
                                 type="card"
                                 arrow="always">
                        <el-carousel-item v-for="item in 4" :key="item">
                            <h3 class="small">{{ item }}</h3>
                        </el-carousel-item>
                    </el-carousel>
                    <span class="demonstration">最多人看</span>
                    <el-carousel ref="carousel"
                                 class="carousel-first"
                                 trigger="hover"
                                 :interval="3000"
                                 height="25rem"
                                 type="card"
                                 arrow="always">
                        <el-carousel-item v-for="item in 4" :key="item">
                            <h3 class="small">{{ item }}</h3>
                        </el-carousel-item>
                    </el-carousel>
                </el-col>
            </div>
        </div>
        <div v-if="ask">
            <div class="background">
                <el-popover
                    placement="top"
                    width="160"
                    v-model="shouCang">
                    <p>是否收藏该电影？</p>
                    <div style="text-align: right; margin: 0">
                        <el-button size="mini" type="text" @click="shouCang = false">取消</el-button>
                        <el-button type="primary" size="mini" @click="save">确定</el-button>
                    </div>
                    <el-button slot="reference" type="warning" style="position:fixed;top: 180px;right: 30px" size="medium">收藏</el-button>
                </el-popover>
                <el-row>
                    <el-col :span="8">
                        <div class="movie-info-top-left">
                            <!--                                    <img class="image" :src="movie.pic"/>-->
                            <img :src="movie.pic" alt="" width="400" height="512" referrerpolicy="no-referrer">
                      </div>
                    </el-col>

                    <el-col :span="16">
                        <div class="movie-info-top-right">
                            <!-- 电影名 -->
                            <div class="movie-name">
                                {{ movie.name }}
                            </div>
                            <el-row>
                                <el-col :span="20">
                                    <div class="each">
                                        <span>导演：</span>
                                        <span>{{ movie.director }}</span>
                                    </div>
                                    <div class="each">
                                        <span>类型：</span>
                                        <span>{{ movie.type }}</span>
                                    </div>
                                    <div class="each">
                                        <span>制片国家/地区：</span>
                                        <span>{{ movie.from }}</span>
                                    </div>
                                    <div class="each">
                                        <span>语言：</span>
                                        <span>{{ movie.language }}</span>
                                    </div>
                                    <div class="each">
                                        <span>主演：</span>
                                        <span>{{ movie.mainActors }}</span>
                                    </div>
                                    <div class="each">
                                        <span>简介：</span>
                                        <span>{{ movie.instruction }}</span>
                                    </div>
                                </el-col>
                            </el-row>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>
        <img src="../../../../assets/images/robot2.png" alt="" width="150" @click="drawer = true" class="aiBtn">
        <el-drawer title="我是标题"
                   :visible.sync="drawer"
                   :with-header="false">
            <el-card>
                <div class="chat-box" ref="chatBox">
                    <div v-for="(msg, index) in messages" :key="index" class="message">
                        <div v-if="msg.type === 'user'" class="user-message">
                            <div class="message-content user-message-content">{{ msg.content }}</div>
                            <img :src="avatar" alt="User" class="avatar" />
                        </div>
                        <div v-if="msg.type === 'bot'" class="bot-message">
                            <img :src="avatar_bot" alt="Bot" class="avatar" />
                            <div class="message-content bot-message-content">{{ msg.content }}</div>
                        </div>
                    </div>
                </div>
                <div class="input-area">
                    <el-input
                        v-model="input"
                        placeholder="请输入您的问题..."
                        @keyup.enter.native="sendMessageMore"
                        class="input-field"
                        :style="{ maxWidth: 'calc(100% - 100px)' }"
                    ></el-input>
                    <el-button type="primary" @click="sendMessageMore">发送</el-button>
                </div>
            </el-card>
        </el-drawer>
    </div>
</template>

<script>
// import {isFavourited} from "../../../../api/chat";

import {mapGetters} from 'vuex'
import {checkFilm, collectFilm, chatAI, movieQA} from '../../../../api/chat'

export default {
  data () {
    return {
      textarea1: '',
      shouCang: false,
      drawer: false,
      ask: false,
      input: '',
      filmCollection: {
        userId: '',
        movieId: ''
      },
      movie: {movieId: 3,
        name: '肖申克的救赎',
        mainActors: '蒂姆·罗宾斯 / 摩根·弗里曼 / 鲍勃·冈顿 / 威廉·桑德勒 / 克兰西·布朗 / 吉尔·贝罗斯 / 马克·罗斯顿 / 詹姆斯·惠特摩 / 杰弗里·德曼 / ' +
                    '拉里·布兰登伯格 / 尼尔·吉恩托利 / 布赖恩·利比 / 大卫·普罗瓦尔 / 约瑟夫·劳格诺 / 祖德·塞克利拉 / 保罗·麦克兰尼 / 芮妮·布莱恩 / 阿方索·弗里曼 ' +
                    '/ V·J·福斯特 / 弗兰克·梅德拉诺 / 马克·迈尔斯 / 尼尔·萨默斯 / 耐德·巴拉米 / 布赖恩·戴拉特 / 唐·麦克马纳斯',
        director: '弗兰克·德拉邦特',
        editor: '斯蒂芬·埃德温·金、弗兰克·德拉邦特',
        language: '英语',
        instruction: '一场谋杀案使银行家安迪（蒂姆•罗宾斯 Tim Robbins 饰）蒙冤入狱，谋杀妻子及其情人的指控将囚禁他终生。在肖申克监狱的首次现身就让监狱“大哥”瑞德' +
                    '（摩根•弗里曼 Morgan Freeman 饰）对他另眼相看。瑞德帮助他搞到一把石锤和一幅女明星海报，两人渐成患难 之交。很快，安迪在监狱里大显其才，担当监狱图书管理员，' +
                    '并利用自己的金融知识帮助监狱官避税，引起了典狱长的注意，被招致麾下帮助典狱长洗黑钱。偶然一次，他得知一名新入狱的小偷能够作证帮他洗脱谋杀罪。燃起一丝希望的安迪找' +
                    '到了典狱长，希望他能帮自己翻案。阴险伪善的狱长假装答应安迪，背后却派人杀死小偷，让他唯一能合法出狱的希望泯灭。沮丧的安迪并没有绝望，在一个电闪雷鸣的风雨夜' +
                    '，一场暗藏几十年的越狱计划让他自我救赎，重获自由！老朋友瑞德在他的鼓舞和帮助下，也勇敢地奔向自由。',
        lastTime: '142分钟',
        time: '1994-09-10(多伦多电影节) / 1994-10-14(美国)',
        from: '美国',
        type: '剧情 / 犯罪',
        pic: 'https://bkimg.cdn.bcebos.com/pic/e7cd7b899e510fb30f24e313f578df95d143ad4ba656?x-bce-process=image/format,f_auto/resize,m_lfit,limit_1,h_1000'},
      messages: [],
      // avatar: localStorage.getItem('avatar'),
      avatar_bot: require('../../../../assets/images/robot.png'),
      avatar: require('../../../../assets/images/user.png'),
      favouriteMovie: {
        mvName: '',
        userId: ''
      }
    }
  },
  methods: {
    sendMessageOne () {
      this.ask = true
      console.log('消息:', this.input)
      if (this.textarea1.trim() === '') return
      this.messages.push({ type: 'user', content: this.input })
      const textarea = this.textarea1
      this.input = ''
      movieQA(textarea).then(res => {
        console.info(res)
      })
    },
    sendMessageMore () {
      console.log('消息:', this.input)
      if (this.input.trim() === '') return

      this.messages.push({ type: 'user', content: this.input })
      const userInput = this.input
      this.input = ''
      chatAI(userInput).then(res => {
        setTimeout(() => {
          this.messages.push({ type: 'bot',
            content: res.data })
          this.scrollToBottom()
        }, 500)
      })

      this.scrollToBottom()
    },
    scrollToBottom () {
      this.$nextTick(() => {
        this.$refs.chatBox.scrollTop = this.$refs.chatBox.scrollHeight
      })
    },
    save () {
      checkFilm(this.userId, this.movie.movieId).then(res => {
        console.info(res)
        if (res) {
          this.filmCollection.userId = this.userId
          this.filmCollection.movieId = this.movie.movieId
          collectFilm(this.filmCollection).then(res => {
            console.info(res)
          })
        } else {
          this.$message({
            message: '已收藏该电影',
            type: 'warning'
          })
        }
      })
    }
  },
  computed: {
    ...mapGetters({
      userId: 'user/getUserId',
      userName: 'user/getUserName'
    })
  }
}
</script>

<style scoped>
.aiBtn{
    position:fixed;
    bottom:10px;
    right:5px;
}
.movie-info-top {
    height: 38rem;
    width: 100%;
    background-size: cover;
}

.movie-info-top .background {
    height: 36rem;
}

.movie-info-top-left, .movie-info-top-right {
    width: 100%;
    height: 100%;
}

/************** top left **************/
.movie-info-top-left .image {
    margin-top: 5%;
    margin-left: 20%;
    text-align: center;
    width: 60%;
}

/************** top right **************/
.movie-info-top-right .movie-name, .demonstration {
    padding-top: 2rem;
    /*color: white;*/
    width: 80%;
    font-size: 2rem;
    font-weight: bold;
}

.movie-info-top-right .each {
    /*color: white;*/
    margin-top: 1rem;
    max-width: 100%;
}

.movie-info-top-right .rate {
    font-size: 0.7rem;
    margin-left: 2rem;
    margin-top: 5px;
    width: 30%;
}

.movie-info-top-right .actors-and-introduction {
    /*color: white;*/
    margin-top: 1rem;
}

.movie-info-top-right .introduction {
    margin-left: 2rem;
    width: 50%;
}

/deep/ .el-rate__text {
    color: #ff9900;
}

@media screen and (max-width: 1200px) {
    .show-first {
        display: none;
    }

    .show-second {
        display: block;
    }

    .movie-info-top {
        height: 100%;
    }

    .movie-info-top .background {
        height: 100%;
    }

    .movie-info-top-left .image {
        margin-top: 20%;
    }

    .movie-info-top-right .rate {
        width: 60%;
    }
}

@media screen and (min-width: 1200px) and (max-width: 4000px) {
    .show-first {
        display: block;
    }

    .show-second {
        display: none;
    }
}

@media screen and (max-width: 450px) {
    .blur-bg {
        height: 26rem;
    }
}

@media screen and (min-width: 450px) and (max-width: 501px) {
    .blur-bg {
        height: 25rem;
    }
}

@media screen and (min-width: 501px) and (max-width: 700px) {
    .blur-bg {
        height: 23rem;
    }
}

@media screen and (min-width: 700px) and (max-width: 800px) {
    .blur-bg {
        height: 24rem;
    }
}

@media screen and (min-width: 800px) and (max-width: 1200px) {
    .blur-bg {
        height: 22rem;
    }
}
.pic {
    width: 100px;
    height: 200px;
    background-image: url("../../../../assets/images/moviePic.png");
}
.el-carousel__item h3 {
    color: #475669;
    font-size: 14px;
    opacity: 0.75;
    line-height: 150px;
    margin: 0;
}

.el-carousel__item:nth-child(2n) {
    background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n+1) {
    background-color: #d3dce6;
}

.chat-box {
    height: calc(100vh - 210px);
    overflow-y: auto;
    padding: 10px;
    border-bottom: 1px solid #dcdfe6;
}
.movieInfo {
    margin-top: 20px;
    /*height: calc(100vh - 210px);*/
    /*overflow-y: auto;*/
    padding: 10px;
    border-bottom: 1px solid #dcdfe6;
}
.input-area {
    display: flex;
    align-items: center;
    margin-top: 10px;
}
.message {
    margin: 10px 0;
    display: flex;
    align-items: center;
}
.user-message {
    margin-top: 2px;
    display: flex;
    align-items: center;
    margin-left: auto;
}
.bot-message{
    margin-top: 2px;
    display: flex;
    align-items: center;
}
.avatar {
    border-radius: 50%;
    margin-right: 10px;
    margin-left: 10px;
    width: 50px;
    height: 50px;
}
.input-field {
    flex: 1;
    margin-right: 10px;
    max-width: calc(100% - 100px);
}
.message-content {
    max-width: 100%; /* 确保消息内容框不超过聊天框宽度 */
    background-color: #f0f0f0; /* 随意选择背景颜色 */
    border-radius: 5px; /* 圆角 */
    padding: 10px; /* 内边距 */
    overflow-wrap: break-word; /* 使长文本换行 */
    white-space: normal; /* 允许文本在标签内换行 */
    word-wrap: break-word; /* 兼容旧版浏览器 */
}
.user-message-content {
    background-color: #d1e7dd; /* 用户消息的背景颜色 */
}
.bot-message-content {
    background-color: #cfe2ff; /* 机器人消息的背景颜色 */
}
</style>

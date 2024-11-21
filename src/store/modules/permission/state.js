export default {
  whiteList: ['/', 'notFound', 'login', 'forbidden', 'badGateway', 'screen', 'center', 'apply', 'homePage'],
  // 下边就定义什么角色能访问什么路由，*表示所有
  permissionMap: {main: ['*']}
  // 1: {
  //   main: ['*']
  // },
  // 2: {
  //   main: ['*']
  // },
  // 3: {
  //   main: ['*']
  // },
  // 4: {
  //   main: ['*']
  // }
}

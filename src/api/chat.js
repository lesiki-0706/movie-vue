import http from '@http/http'
// 查询
export const saveFavourite = () => http.POST('/api/favouriteMovie/saveFavouriteMovie')
// 是否收藏
export const isFavourited = () => http.POST('/api/favouriteMovie/isFavourited')

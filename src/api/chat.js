import http from '@http/http'
// 查询
export const saveFavourite = () => http.POST('/api/favouriteMovie/saveFavouriteMovie')
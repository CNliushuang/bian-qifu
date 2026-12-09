export default {
  products () {
    return $axios.get('/qifu/points/products').then(response => response.data)
  },
  wallet () {
    return $axios.get('/qifu/points/wallet').then(response => response.data)
  },
  verify (transactionId, type) {
    return $axios.post('/qifu/points/verify', { transaction_id: transactionId, type: type || 'qifu' }).then(response => response.data)
  },
  orders (start, limit) {
    return $axios.get('/qifu/points/orders', { params: { start: start || 0, limit: limit || 30 } }).then(response => response.data)
  },
  logs (start, limit, type) {
    return $axios.get('/qifu/points/logs', { params: { start: start || 0, limit: limit || 30, type: type || '' } }).then(response => response.data)
  }
}

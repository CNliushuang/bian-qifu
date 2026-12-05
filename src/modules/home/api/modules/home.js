export default {
  getSpaceList(successCb, errorCb){
    $axios.get(`/spaces`).then(function (response) {
      successCb && successCb(response.data)
    }).catch(function (error) {
      errorCb && errorCb(error)
    });
  },
  updateUserInfo({nickName,avatarUrl,language},successCb,errorCb){
    let payload = {}
    if (nickName !== undefined) payload.nickName = nickName
    if (avatarUrl !== undefined) payload.avatarUrl = avatarUrl
    if (language !== undefined) payload.language = language
    $axios.patch(`/users/my`, payload).then(response => {
      successCb && successCb(response.data)
    }).catch(error => {
      errorCb && errorCb(error)
    })
  }
}

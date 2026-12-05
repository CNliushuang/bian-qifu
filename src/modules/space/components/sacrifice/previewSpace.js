// A development-only fixture rendered by the real sacrifice page. No API writes.
export function isSacrificePreview (route) {
  return process.env.NODE_ENV === 'development' && route && route.params && route.params.id === 'preview'
}

export function createPreviewSpace () {
  return {
    id: 1,
    name: '彼岸祈福',
    type: 2,
    creatorId: -1,
    backgroundId: 1,
    frameId: 1,
    vip: 0,
    combineImage: 0,
    spaceUsers: [{ id: 1, name: '先人', avatarUrl: require('./images/item_yi_xiang.png') }],
    showEpitaph: false,
    epitaph: '',
    config: { friendIds: [], commentScope: 'all' },
    products: ['item-xiang', 'item-la-zu', 'item-xuan-hua', 'item_shuiguo'],
    logs: []
  }
}

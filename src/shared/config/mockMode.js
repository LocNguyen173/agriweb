const enabledValues = ['true', '1', 'yes', 'on']

const useMockData = enabledValues.includes(
  String(process.env.VUE_APP_USE_MOCK_DATA || '').toLowerCase()
)

export { useMockData }

let toolCount = 0

export function register(on) {
  on('session.start', async ($, event, next) => {
    await $.command.register({
      name: 'count-tools',
      description: '查看本次加载以来的工具调用次数',
    })
    return next(event)
  })

  on('tool.call', async ($, event, next) => {
    toolCount += 1
    $.ui.invalidate('ui.render')
    return next(event)
  })

  on('command.run', { command: 'count-tools' }, async () => {
    return { text: '本次加载以来，工具调用次数：' + toolCount }
  })

  on('ui.render', { component: 'Spinner' }, async ($, event, next) => {
    return next({
      ...event,
      props: { ...event.props, suffix: ' · 工具调用：' + toolCount },
    })
  })
}

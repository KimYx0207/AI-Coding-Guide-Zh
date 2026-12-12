import { expect, test } from 'claude-code/testing'

test('读两份交班材料，查看计数时不应再加一', async ($, on) => {
  on('tool.call', () => ({ result: '虚构交班记录' }))
  const count = async () => (await $.command.run({
    command: 'count-tools', args: ''
  })).text

  expect(await count()).toBe('本次加载以来，工具调用次数：0')
  for (const file_path of ['notes.md', 'reply.md']) {
    await $.tool.call({ tool: 'Read', file_path })
  }
  expect(await count()).toBe('本次加载以来，工具调用次数：2')
  expect(await count()).toBe('本次加载以来，工具调用次数：2')
})

test('重新加载的模块从零开始', async ($) => {
  const result = await $.command.run({ command: 'count-tools', args: '' })
  expect(result.text).toBe('本次加载以来，工具调用次数：0')
})

// 展签的原版处理。请对照标题规则检查三条输出。
export function headline(id: string, draft: string): string {
  return draft || '待命名 ' + id;
}

console.log(JSON.stringify([
  headline('K01', '  山 路  '),
  headline('K02', '  '),
  headline('K03', '0'),
]));

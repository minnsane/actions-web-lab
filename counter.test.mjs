import test from 'node:test'
import assert from 'node:assert/strict'
import {change} from './src/counter.mjs'
for (const [count, delta, expected] of [[0,1,1],[2,-1,1],[0,-1,0],[9,0,0],[98,1,99],[99,1,99],[99,-1,98]]) {
  test('change('+count+', '+delta+')', () => assert.equal(change(count,delta), expected))
}
test('상한에서 초기화', () => assert.equal(change(99,0), 0))

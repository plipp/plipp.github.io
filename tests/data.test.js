import assert from 'node:assert/strict'
import test from 'node:test'
import { earlier, education, eras, facts, guild, links, roles } from '../src/data.ts'

function assertUniqueKeys(items, key, name) {
  const keys = items.map((item) => item[key])
  assert.ok(keys.length > 0, `${name} should not be empty`)
  assert.ok(keys.every((value) => typeof value === 'string' && value.length > 0), `${name} should have non-empty ${key} values`)
  assert.equal(new Set(keys).size, keys.length, `${name} should have unique ${key} values`)
}

test('portfolio data has non-empty, unique keys for rendered lists', () => {
  assertUniqueKeys(facts, 'value', 'facts')
  assertUniqueKeys(eras, 'years', 'eras')
  assertUniqueKeys(roles, 'company', 'roles')
  assertUniqueKeys(earlier, 'years', 'earlier career')
  assertUniqueKeys(education, 'what', 'education')
  assertUniqueKeys(links, 'label', 'links')
  assertUniqueKeys(guild.points.map((point) => ({ point })), 'point', 'guild points')

  for (const role of roles) {
    assertUniqueKeys(role.points.map((point) => ({ point })), 'point', `${role.company} points`)
  }
})

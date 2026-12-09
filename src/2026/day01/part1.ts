#!/usr/bin/env -S npx tsx

import {stdin as input} from 'node:process'

const readInput = async () => {
  const lines: string[] = []
  for await (const line of input) {
    lines.push(...String(line).trim().split('\n'))
  }
  return lines
}
const text = await readInput()

const frequency = text.reduce((prev: { [key: string]: number }, curr): { [key: string]: number } => {
  if (prev[curr] != undefined) {
    prev[curr] += 1
  }
  else {
    prev[curr] = 1
  }
  return prev
}, {})

const result = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .filter((_, idx) => idx < 3)
    .reduce((prev, curr) => prev * +curr[0], 1)

console.table(result)
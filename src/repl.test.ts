import { cleanInput } from './repl.js'
import { describe, expect, test } from 'vitest'

describe.each([
    {
        input: ["  hello   world "],
        expected: ["hello", "world"]
    },
    {
        input: ["boots AND  CaTs  "],
        expected: ["boots", "and", "cats"]
    },
    {
        input: [" mY   other node"],
        expected: ["my", "other", "node"]
    }
])("cleanInput($input)", ({input, expected}) => {
    test(`Expected: ${expected}`, () => {

        expect(cleanInput(input[0])).toHaveLength(expected.length);
        for(const i in expected){
            expect(cleanInput(input[0])[i]).toBe(expected[i]);
        }

    })
})
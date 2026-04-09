// import { describe, it, expect } from '@jest/globals'; // Jika memakai Jest
import test from 'node:test';
import assert from 'node:assert';
import { isValidEmail } from './emailValidator.js';

test('Email Validator', async (t) => {
    await t.test('should return true for a valid email', () => {
        assert.strictEqual(isValidEmail('test@example.com'), true);
        assert.strictEqual(isValidEmail('user.name+tag@domain.co.id'), true);
    });

    await t.test('should return false for an invalid email', () => {
        assert.strictEqual(isValidEmail('testexample.com'), false);
        assert.strictEqual(isValidEmail('test@.com'), false);
        assert.strictEqual(isValidEmail('test@com'), false);
        assert.strictEqual(isValidEmail(''), false);
    });
});

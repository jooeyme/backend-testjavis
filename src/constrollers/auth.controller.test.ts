import test from 'node:test';
import assert from 'node:assert';
import { register, login } from './auth.controller.js';
import type { Request, Response } from 'express';

test('Auth Controller Validation', async (t) => {
    const mockResponse = () => {
        const res: any = {};
        res.status = (code: number) => {
            res.statusCode = code;
            return res;
        };
        res.json = (data: any) => {
            res.body = data;
            return res;
        };
        return res;
    };

    await t.test('register should return 400 if fields are missing', async () => {
        const req: any = { body: {} };
        const res = mockResponse();

        await register(req as Request, res as Response);

        assert.strictEqual(res.statusCode, 400);
        assert.strictEqual(res.body.message, "Semua field harus diisi");
    });

    await t.test('register should return 400 if name < 3 chars', async () => {
        const req: any = { body: { name: 'ab', email: 'test@example.com', password: 'password', confirmPassword: 'password' } };
        const res = mockResponse();

        await register(req as Request, res as Response);

        assert.strictEqual(res.statusCode, 400);
        assert.strictEqual(res.body.message, "Nama minimal 3 karakter");
    });

    await t.test('register should return 400 if password < 6 chars', async () => {
        const req: any = { body: { name: 'abc', email: 'test@example.com', password: 'pass', confirmPassword: 'pass' } };
        const res = mockResponse();

        await register(req as Request, res as Response);

        assert.strictEqual(res.statusCode, 400);
        assert.strictEqual(res.body.message, "Password minimal 6 karakter");
    });

    await t.test('register should return 400 if passwords do not match', async () => {
        const req: any = { body: { name: 'abc', email: 'test@example.com', password: 'password', confirmPassword: 'password1' } };
        const res = mockResponse();

        await register(req as Request, res as Response);

        assert.strictEqual(res.statusCode, 400);
        assert.strictEqual(res.body.message, "password tidak match");
    });

    await t.test('login should return 400 if missing email or password', async () => {
        const req: any = { body: { email: 'a@b.com' } };
        const res = mockResponse();

        await login(req as Request, res as Response);

        assert.strictEqual(res.statusCode, 400);
        assert.strictEqual(res.body.message, "Email dan password harus diisi");
    });
});

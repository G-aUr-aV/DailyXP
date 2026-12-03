import assert from 'node:assert/strict';
import test from 'node:test';
import { detectPlatform } from '../src/services/dsaService.js';
import { fetchCodeforcesProblemFromUrl } from '../src/services/codeforcesService.js';

test('identifies supported sites by hostname', () => {
    assert.equal(detectPlatform('https://leetcode.cn/problems/two-sum/'), 'leetcode');
    assert.equal(detectPlatform('https://WWW.CODEFORCES.COM/problemset/problem/1/A'), 'codeforces');
    assert.equal(detectPlatform('https://cses.fi/problemset/task/1068'), 'cses');
    assert.equal(detectPlatform('https://www.codechef.com/problems/FLOW001'), 'codechef');
    assert.equal(detectPlatform('https://example.test/codeforces.com/'), 'unknown');
    assert.equal(detectPlatform('https://codeforces.com.example.test/'), 'unknown');
    assert.equal(detectPlatform('file://codeforces.com/'), 'unknown');
    assert.equal(detectPlatform(null), 'unknown');
});

test('fetches Codeforces EDU problem pages only from the fixed HTTPS origin', async (t) => {
    const path = '/edu/course/2/lesson/7/1/practice/contest/289390/problem/C';
    const request = t.mock.method(globalThis, 'fetch', async () => ({
        ok: true,
        text: async () => '<div class="problem-statement"><div class="header"><div class="title">Fixture problem</div></div></div>',
    }));

    const fixture = await fetchCodeforcesProblemFromUrl(`https://www.codeforces.com${path}`);
    assert.equal(fixture.title, 'Fixture problem');
    assert.equal(request.mock.calls[0].arguments[0], `https://codeforces.com${path}`);
    assert.equal(request.mock.calls[0].arguments[1].redirect, 'error');
    assert.equal(await fetchCodeforcesProblemFromUrl(`https://example.test/codeforces.com${path}`), null);
    assert.equal(request.mock.callCount(), 1);
});

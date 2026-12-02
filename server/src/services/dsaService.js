/**
 * DSA Service - Unified DSA platform fetching service
 * Detects platform from URL and fetches problem details
 */

import { fetchLeetCodeProblemFromUrl } from './leetcodeService.js';
import { fetchCodeforcesProblemFromUrl } from './codeforcesService.js';
import { fetchCSESProblemFromUrl } from './csesService.js';
import { fetchCodeChefProblemFromUrl } from './codechefService.js';

const platformByHost = new Map([
    ['leetcode.com', 'leetcode'],
    ['www.leetcode.com', 'leetcode'],
    ['leetcode.cn', 'leetcode'],
    ['www.leetcode.cn', 'leetcode'],
    ['codeforces.com', 'codeforces'],
    ['www.codeforces.com', 'codeforces'],
    ['cses.fi', 'cses'],
    ['www.cses.fi', 'cses'],
    ['codechef.com', 'codechef'],
    ['www.codechef.com', 'codechef'],
]);

export function detectPlatform(url) {
    if (typeof url !== 'string' || url.length > 2048) return 'unknown';

    let parsed;
    try {
        parsed = new URL(url);
    } catch {
        return 'unknown';
    }

    if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password || parsed.port) {
        return 'unknown';
    }
    return platformByHost.get(parsed.hostname) ?? 'unknown';
}

/**
 * Fetch problem details from any supported DSA platform
 * @param {string} url - Problem URL
 * @returns {Object|null} - Problem details with standardized format, or null
 */
export async function fetchDSAProblem(url) {
    const platform = detectPlatform(url);

    let problemDetails = null;

    switch (platform) {
        case 'leetcode':
            console.log('Fetching LeetCode problem');
            problemDetails = await fetchLeetCodeProblemFromUrl(url);
            break;
        case 'codeforces':
            console.log('Fetching Codeforces problem');
            problemDetails = await fetchCodeforcesProblemFromUrl(url);
            break;
        case 'cses':
            console.log('Fetching CSES problem');
            problemDetails = await fetchCSESProblemFromUrl(url);
            break;
        case 'codechef':
            console.log('Fetching CodeChef problem');
            problemDetails = await fetchCodeChefProblemFromUrl(url);
            break;
        default:
            console.log('Unknown platform');
            return null;
    }

    if (!problemDetails) {
        console.log('Problem details not found');
        return null;
    }

    // Return standardized format
    return {
        platform,
        id: problemDetails.id,
        title: problemDetails.title,
        difficulty: problemDetails.difficulty || 'unknown',
        description: problemDetails.description || '',
        topics: problemDetails.topics || [],
        url: problemDetails.url || url,
        rating: problemDetails.rating, // For Codeforces
        constraints: problemDetails.constraints // For CSES (or others)
    };
}

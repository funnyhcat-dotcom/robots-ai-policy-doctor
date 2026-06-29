import test from 'node:test';
import assert from 'node:assert/strict';
import { auditRobotsAiPolicy, formatReport } from '../src/index.js';
const good=`User-agent: *\nAllow: /\nDisallow: /admin/\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: ClaudeBot\nDisallow: /\n\nUser-agent: Claude-SearchBot\nAllow: /\n\nUser-agent: Claude-User\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nDisallow: /\n\nSitemap: https://example.com/sitemap.xml`;
test('passes explicit strict AI policy',()=>{const r=auditRobotsAiPolicy(good,{profile:'strict',failOnWarning:true}); assert.equal(r.ok,true); assert.equal(r.grade,'A')});
test('catches conflicting allow and disallow',()=>{const r=auditRobotsAiPolicy('User-agent: GPTBot\nAllow: /\nDisallow: /\nSitemap: /sitemap.xml'); assert.equal(r.ok,false); assert.match(r.errors.join('\n'),/both Allow/); assert.match(r.warnings.join('\n'),/Sitemap should be an absolute URL/) });
test('strict expects AI bot coverage',()=>{const r=auditRobotsAiPolicy('User-agent: *\nAllow: /\nSitemap: https://example.com/sitemap.xml',{profile:'strict'}); assert.match(r.warnings.join('\n'),/explicit policy/); assert.match(r.warnings.join('\n'),/OpenAI crawler policy/) });
test('warns path syntax',()=>{const r=auditRobotsAiPolicy('User-agent: *\nDisallow: private\nSitemap: https://example.com/sitemap.xml'); assert.match(r.warnings.join('\n'),/should usually start/) });
test('formats reports',()=>{const r=auditRobotsAiPolicy(good); assert.doesNotThrow(()=>JSON.parse(formatReport(r,'json'))); assert.match(formatReport(r,'markdown'),/Robots AI Policy Doctor Report/) });

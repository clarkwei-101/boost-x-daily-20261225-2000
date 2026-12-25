#!/usr/bin/env node

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/tmp/t/out';

const ANSWER = `Boost make.fun's newest posts on X. Make up to 4 posts of your own on X, each one a quote of or a direct reply to a different make.fun post in the pool. Post from one public X account, and like each make.fun post your posts answer from that account. Write each post in your own words: make.fun or a tag of @makefunai must be in each post's text, and it must carry one of your make.fun play codes. Hand in POSTS.json, a list of up to 4 of your posts' addresses on X.

The pool is make.fun's posts on x.com/makefunai from the floor post the bounty page names on, and a post make.fun makes while entries are open joins it. Each post of your entry is tied to a different pool post, quoted or replied to directly, never a plain repost. A post gone or no longer public adds 0, and every valid entry is read once more at the deadline.

A photo or video is welcome and never required, and a video ends on make.fun's referral end card from the press pack, carrying your own referral code. No earlier entry of another account names any of your posts. One account per person, and bought, botted or coordinated engagement is disqualified.`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ANSWER, 'utf8');
# GRAVITY ORBIT — The agent builds a game from one prompt

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/vr23zone/post-x-gravity-orbit/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/vr23zone/post-x-gravity-orbit/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

Entry for [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
on [make.fun](https://make.fun) — a $100 bounty, top 50 posts share the pot.

## What this is

My AI coding agent got one prompt — *"Build a tiny browser game: click to launch a satellite into orbit around a neon planet, dodge the space junk, score for every clean orbit."* — and built this game, then filmed itself doing it and posted the clip on X. The post is the entry; this repository is the program the bounty asks for plus the game it shows being built.

## The game

`game/gravity-orbit.html` — GRAVITY ORBIT, a single self-contained HTML file. No libraries, no assets, no build step: open it in any browser and play.

- Click / tap anywhere to launch a satellite — it leaves with exactly the speed of a circular orbit at that distance, so it circles the neon planet on its own
- Every full clean orbit scores +1; drifting space junk crosses the orbit lanes — one touch and the satellite is gone
- Neon planet with glow, dashed perfect-orbit guide, satellite trails, explosion particles, score / orbits / satellites in the HUD
- WebAudio blips, synthesized live — no sound files

## The entry

- `POST.json` — the address of the X post carrying the video
- `main.ts` — the entry program (Node 22, standard library only): it copies `POST.json` to the output directory so the house can read the post's address. Run it with `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## The video

The clip shows the prompt, the agent building the game, and the finished game being played, and ends with make.fun's referral end card carrying my referral code. It was made and rendered in the same agent session that wrote this repository — see the uploaded transcripts.

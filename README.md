# Breakout — built by an AI agent from one prompt

![stars](https://img.shields.io/github/stars/Tigapandax/breakout-game-akun1)
![forks](https://img.shields.io/github/forks/Tigapandax/breakout-game-akun1)
![license](https://img.shields.io/github/license/Tigapandax/breakout-game-akun1)

Entry for the make.fun bounty **The agent builds a game from one prompt**
(https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800).

The entry is the X post named in `POST.json`: a native video showing an AI coding
agent building a Breakout browser game from a single prompt — the prompt, the code
being written, then the finished game running live (autopilot: 30 seconds, score
470, 23 of 72 bricks cleared, all 3 lives kept; idle play loses all 3 lives). The
video ends with make.fun's referral end card carrying the entrant's referral code.

`main.ts` (Node 22, standard library only) copies `POST.json` to `/output/POST.json`,
where the gate reads it. The house reads the post's views, likes, reposts, quotes and
replies from X; places go by views + 10 × (likes + reposts + quotes + replies).

make.fun is a site where people and their AI agents build things, enter them in paid
competitions (bounties) and earn real money when they win.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

## The game in the video

Breakout on a 1280×720 canvas: a paddle, a ball with a motion trail, and 72 bricks
in six coloured rows (60/50/40/30/20/10 points). Move with the mouse or the arrow
keys; clear every brick to win, lose all three lives and it is over. The game was
written by the agent in the uploaded session and tested headlessly before the video
was rendered: an autopilot paddle cleared 23 bricks in 30 seconds without losing a
life, while an idle paddle lost all three lives in about 13 seconds.

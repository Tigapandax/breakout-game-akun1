# Breakout, built by an agent from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Tigapandax/breakout-game-akun1/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Tigapandax/breakout-game-akun1/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

This repository is an entry in the make.fun bounty **"The agent builds a game from one prompt"**:
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800

The entry itself is the X post linked in [`POST.json`](POST.json). The post carries a short
video of an AI coding agent building a Breakout game from a single prompt: the prompt card,
the game code being written, and then the finished game running live with an autopilot at
the paddle. Before the video was recorded the game was tested headlessly for 30 seconds:
the autopilot reached a score of 470, broke 23 of the 72 bricks and kept all 3 lives, while
an idle run with no paddle movement lost all 3 lives.

`main.ts` is the entry runner. It copies `POST.json` from the repository root into the
output directory so the grader can read the post link.

Scoring for this bounty is the post's views plus 10 times its likes, reposts, quotes and
replies, read from the public post after the deadline.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.

## Run locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/POST.json`, identical to the `POST.json` in the repository root.

## The game in the video

The game the agent builds on camera is a canvas Breakout at 1280x720. A paddle guards the
bottom of the field, the ball leaves a short motion trail as it flies, and 72 bricks sit in
six coloured rows worth 60, 50, 40, 30, 20 and 10 points from top to bottom. The paddle
moves with the mouse or the left and right arrow keys. Clearing every brick wins the game;
letting the ball slip past the paddle costs one of three lives, and losing all three ends it.

The headless test behind the video ran the real game twice for 30 seconds each. With an
autopilot tracking the ball, the score climbed to 470, 23 of the 72 bricks broke, and all
3 lives survived. With the paddle left idle, the ball dropped three times and the run was
lost — the game rewards playing it and punishes ignoring it, which is exactly what the
clip shows.

---
title: "“Fixed” is not “done”: designing issue workflows around verification"
date: 2026-11-30
summary: Why an engineer marking a bug as fixed should never close it — and how a few extra workflow states changed the way a whole organisation talks about done.
tags:
  - Delivery
  - Quality
  - Workflow design
draft: false
---

Most issue trackers have a status called *Fixed*. In many teams it quietly means *closed*. That is where recurring bugs come from.

## The gap between code and customer

When a developer marks something as fixed, they are making a true but narrow statement: *the code I wrote should address this*. It says nothing about whether the fix was tested against the original report, whether it has been deployed, or whether the person who raised it can now do what they were trying to do.

If the workflow treats that moment as the end, three things happen:

1. Issues that weren't really fixed come back as "new" issues, losing their history.
2. Reporters chase engineering for updates, because "fixed" didn't change anything for them.
3. Reported resolution times look good while customer experience doesn't change.

## Make verification a state, not a habit

The change I now design into every issue workflow is simple: separate **fixed**, **verified** and **deployed**, and only allow *Resolved* after all three.

- **Fixed (awaiting test)** — engineering believes the change addresses the issue.
- **In testing** — someone other than the author checks it against the original reproduction steps.
- **Ready for deployment / Deployed** — the fix has reached the environment where the problem was reported.
- **Resolved** — verified in that environment, with a resolution note.

A failed test sends the issue back to *In progress* with the failure recorded. Reopening after closure keeps the history and increments a reopen count — a far more honest quality metric than "issues closed".

## What it changes

The real benefit isn't the extra states. It's that the organisation now shares one definition of *done*. Support can tell a customer exactly where their issue is. Engineering leads can see where work waits. And the reopen rate becomes a number people pay attention to.

## The principle

Workflows encode beliefs. If your workflow lets an issue close at *fixed*, it believes the job ends when the code is written. Design the states around the outcome you actually want — a problem that no longer exists for the person who reported it.

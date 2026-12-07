---
title: "Your AI project is an analytics project in disguise"
tag: Analytics and AI
dek: "Before the model, there is a question nobody has defined and a metric nobody trusts. Fix those first."
---

Teams want an assistant that answers questions about the business. The first demo looks great. Then someone asks "how many active customers do we have?" and three people get three answers, and so does the model.

## Definitions come first

A language model over your warehouse is only as good as the meaning layered on top of it. If "active customer" is defined in four dashboards four ways, retrieval will happily find all four.

## What to build before the model

- A metrics layer with one owned definition per business term.
- Documentation on the models people actually query, written for a newcomer.
- A small set of real questions with known answers, to evaluate against.

## Then the model

With those in place, the AI part gets smaller and much more reliable. Most of the work was analytics all along.

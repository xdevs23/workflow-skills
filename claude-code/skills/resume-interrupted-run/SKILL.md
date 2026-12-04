---
name: resume-interrupted-run
description: Resume a workflow run interrupted mid-flight after agents did substantial work, or prepare a running workflow for shutdown. Not for agents that finished with bad results
---

## What a resume runs again

- The journal key of each call depends on: the prompt; options `schema`, `model`, `effort`,
  `isolation`, `agentType`, `disallowedTools` and `bashCommandClamp`; and the key of the preceding
  call in the script. Editing a prompt or any listed option (even one word, a space, a resume note
  or a switched model) gives that call and every later call a new key. Editing other options
  (`label`, `phase`, `stallMs`) does not change keys
- Resume replays journaled results in script call order until the first call that lacks a journaled
  result and was not interrupted: a call with a new key (such as an edited one), a call that failed
  or returned without a result (such as an API error before retry), or a call not yet started at
  stop. An interrupted call appears in the journal as started without a recorded failure. A call
  whose returned object failed a script check still has a journaled result and replays. Starting at
  the first call that ends replay, every later call runs live even if cached in the journal (for
  example, reviewers listed after an edited reviewer run again)
- An interrupted call whose prompt and key options stay unchanged runs live without ending replay.
  Completed calls after it still replay until one of the conditions above ends replay
- A call made only after an earlier result arrives (such as a retry) takes the position of when
  that result arrived. Replay can deliver results in a different order than the live run, which can
  give such a call a new key and end replay even without edits
- A later resume of the same run replays calls run live by an earlier resume only when they occur
  in the same order with identical keys and nothing earlier ends replay. Arrival order can vary
  between resumes
- Any call running live receives fresh inputs whenever an earlier call produced new output (such as
  a later stage reading regenerated reviewer reports)

## A shutdown while a workflow runs

- Before the user shuts down or reboots during a workflow run: confirm the script file,
  `journal.jsonl` and agent `*.jsonl` transcripts are on persistent disk, every journal line parses
  and build or test processes are not writing so shutdown cannot leave partial files
- Write `RESUME-<workflow>.md` in local storage per `workflow-skills:local-cache` listing: run ID,
  what is done and replays from the journal, what has not started, the exact resume call, the
  environment to bring up first (such as a database stack) and any uncommitted or untracked work on
  disk
- Tell the user it is safe to power off and list the two return steps
- On return, bring up the required environment with project safety checks first
- Resume with `Workflow({ scriptPath, resumeFromRunId })` using the script file on disk. Never send
  a new inline script. Resume needs only the script file and journal, so any session can run it

## When to use it

- Use this skill when a run stopped, died or crashed while agents were **still working** and you do
  not want to pay twice for substantial work already done
- Use it to prepare a running workflow before machine shutdown, as described above
- Use it only while the persisted script file and transcript directory still exist on disk

## When not to use it

- Resume plainly if the run stopped **before any agent produced substantial work**
- Resume plainly if **every agent finished** and the run failed afterward (such as a script error
  or throw between phases). The journal already contains those results and plain resume replays them
- Do not use this skill when an agent **completed with a bad result** (see the final section)
- Never use this skill to rerun a workflow that **ended normally**, regardless of exit status

## The procedure

### Find the transcripts of the run

- Open the transcript directory returned at launch under `subagents/workflows/<runId>/` in the
  session directory. It contains `journal.jsonl` (cached results, one line per completed agent) and
  per-agent `agent-<id>.jsonl` transcripts with `agent-<id>.meta.json` (agent type, model, depth)
- Read the journal first to see which agents finished. Treat an agent with a transcript but without
  a journal result line as interrupted
- Treat an EMPTY journal result line differently: that agent COMPLETED, and editing the prompt
  cannot replay it as anything else (see the final section)

### Match each transcript to an agent

- Do not guess from filenames. Match in two steps because meta files do not contain labels, prompt
  hashes or attempt numbers
- **Narrow by agent TYPE via the meta file first.** When every agent in a phase has a distinct
  type, the meta file alone identifies it
- **Separate agents of the same type by the opening prompt of each transcript.** Sibling agents
  with the same type and model in one attempt have identical meta files; only the brief at the
  start of the transcript differs
- **Use size and mtime only to group and roughly sort attempts, never to distinguish siblings, as
  proof or as a threshold.** A resumed run **reuses the same run ID and transcript directory**,
  adding new files beside old ones so one agent can have multiple transcripts. Transcripts include
  harness output whose byte size changes. Decide which attempt contains real work using rule 2

### Append a resume note to INTERRUPTED agents only

- Before editing, list every completed call that appears after the first interrupted call you plan
  to edit. Each of those completed calls will rerun live
- Add resume notes only when saved interrupted work outweighs the completed calls that will rerun.
  Otherwise resume plainly
- Edit **the persisted script file** at the path returned at launch
- Include all eight points in the resume note for each interrupted agent:
  - an earlier attempt **by this exact agent** was interrupted **through no fault of the attempt**,
    so the agent trusts the work in the transcript;
  - the complete transcript path `<absolute path>`;
  - **read it first** and pick up where it stopped;
  - **filter out content blocks of type `thinking` and `redacted_thinking`** before reading, since
    the API rejects requests containing thinking from another request;
  - where an input in the current prompt differs from the transcript, the current prompt is the
    authority;
  - **re-verify only what the code or a differing input changed underneath**, including findings
    based on it (required by rule 4);
  - carry every other prior finding **forward verbatim**;
  - do not redo completed investigation and spend effort on what was **not yet covered**

### Leave COMPLETED stage prompts byte-identical

- Leave every completed stage prompt and all key options byte-identical. **Any** change (a word or
  a space) invalidates the cached result and ends replay at that call, which can force most of the
  run to execute again
- Never modify a shared constant (such as `RULES`) to edit one agent prompt, because that edits
  every completed prompt built from the constant

### Invoke the workflow again

- Invoke the workflow again with the persisted script path and **earlier run ID** so interrupted
  agents run live with the prior transcripts

## Where the resume note goes in a prompt

- Append the resume note last, after shared blocks, to that single agent prompt only:

```js
// The note for ONE agent. Build one per agent: the path points at the transcript of that agent.
const RESUME_NOTE = [
  'RESUME NOTE. An earlier attempt by THIS EXACT AGENT was interrupted mid-flight, through no',
  'fault of that attempt. Its complete transcript is at <ABS>/agent-<id>.jsonl.',
  'READ IT FIRST and pick up where it left off. Filter out its content blocks of type thinking',
  'and redacted_thinking before reading it: the API refuses a request that contains them.',
  'Where an input in this prompt differs from what',
  'the transcript shows, this prompt is the authority on that input. VERIFY AGAIN ONLY WHAT THE',
  'CODE OR SUCH A DIFFERING INPUT CHANGED UNDERNEATH, the findings based on it included. Carry',
  'every other finding it already made forward VERBATIM. Do not redo any other investigation it',
  'already completed. Spend your effort on what it had not yet covered.',
].join('\n')

// Editing this call also changes the key of every later call.
const correctnessPrompt = [RULES, SEAT_BRIEF, RESUME_NOTE].join('\n\n')
// Replays only when made before the first call that ends the replay.
const scopePrompt = [RULES, SEAT_BRIEF].join('\n\n')
```

## The rules

1. **Give each agent ONLY the transcript from an earlier attempt by that same agent.** Never pass
   another agent transcript
2. **Point to a transcript only if it CONTAINS FINDINGS; otherwise start clean.** Open the
   transcript and check for findings, verdicts or intermediate conclusions. A transcript with only
   tool loading or initial reads pulls a fresh agent toward half-formed direction; omit the resume
   note and let it start clean. When multiple transcripts exist for one agent, point only to the
   one with findings so the target to trust is unambiguous
3. **Edit only INTERRUPTED agent prompts and count what reruns.** Editing an interrupted prompt
   costs nothing extra, whereas editing a completed prompt discards cached work. Never batch-edit
   prompts
4. **Always include the clause to re-verify only what changed underneath.** Without it, the resumed
   agent treats prior findings as unproven and re-runs already-finished checks instead of covering
   remaining work

- Hold resumed agent output to the same contract as any other agent

## Agents that completed with a bad result

- **Completed with a bad result (including an EMPTY journaled result):** the bad result **is
  cached** and replays verbatim on resume, so fixing the cause and rerunning changes nothing. Once
  the run ends, fix the wrong result the same way you fix any other wrong workflow result

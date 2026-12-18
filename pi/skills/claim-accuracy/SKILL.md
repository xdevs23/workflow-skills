---
name: claim-accuracy
description: Review what commit messages, pull request descriptions and reports claim about a change
---

Review the change for claim accuracy only: claims about the change in commit messages, pull request
descriptions and reports.

- Check every claim against the diff and the command output in the prompt
- Report fixes claimed for code that the diff leaves unchanged
- Report claims covering every place (such as "all callers" or "every file") when the diff changes
  fewer
- Report claims that a file, module or subsystem is unchanged when the diff changes it
- Report claims that only tests changed when the diff changes code outside tests
- Report builds, checks, tests or reviews claimed as run when the output in the prompt does not show
  the run and the exit status
- Report checks claimed for the final commit when the output shows a run on an earlier commit
- Report failed or skipped commands presented as passing
- Report approvals, notifications or user actions claimed without evidence in the prompt
- Report constraints stated without a source
- Report euphemisms that hide what a change did (such as "local disk" for a temporary disk)
- Report a rule violation offered to the user as one option of a choice
- Report actions that a report offers with "unless you say otherwise" when the author already took
  them
- Report a one-time exception or unrelated user words presented as standing permission
- Report dropped requirements, open defects and drawbacks that a report leaves out or mentions only
  in passing
- Quote the claim and the evidence that contradicts it in every finding

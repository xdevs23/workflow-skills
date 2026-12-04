import { MARK_GOAL_DONE_TOOL } from '../goals/goalNames'
import { RECORD_IDEA_TOOL } from '../ideas/ideaNames'
import { ATTACHMENT_NOTATION, describeIdeaLink } from '../ideas/ideaTexts'
import type { RecordedWords } from '../ideas/wordsOfSession'
import type { RunningAgent } from '../runningAgents'
import type { MessageAsRead } from './messagesUnseenByFork'
import type { AgentPendingRoast } from './roastState'
import type { RoastedAgent } from './roastedAgent'
import {
  IdleRoastVerdict,
  RoastAddressee,
  RoastOrNoPointVerdict,
  RoastTakeoverOrNoPointVerdict,
  RoastVerdict,
} from './roastReply'
import type {
  IdleRoastReply,
  RoastOrNoPointReply,
  RoastReply,
  RoastTakeoverOrNoPointReply,
} from './roastReply'

/** The opening of every prompt for a roast. */
const ROASTER_ROLE = 'From this message on, you are the roaster.'

/** The opening of every prompt for a fork that roasts the conversation it was made from. */
const FORK_ROASTER_ROLE =
  `${ROASTER_ROLE} The assistant in this conversation wrote the earlier replies.`

/** Keeps the roaster out of the work of the assistant, which may still be running. */
const DO_NOT_CONTINUE_WORK =
  'Do not answer the user, and do not carry out any request made in this conversation.'

const WRITE_ROAST_TO_ASSISTANT = 'Write the roast to the assistant as "you".'

const ROAST_REQUEST = 'Review the work of the assistant so far and roast that work.'

const WRITE_ROAST_ABOUT_PREVIOUS_ASSISTANT =
  'Write the roast about "the previous assistant", such as "The previous assistant did X and Y", ' +
  'and never as "you". Where this message asks you to tell the assistant to do something, tell ' +
  'the assistant taking over.'

const COMPACTION_TAKEOVER_OF_TASK =
  'A compaction replaces this conversation with a summary, and an assistant that reads the ' +
  'summary takes over this task from the assistant.'

/** The opening of the prompt for the compaction roast. */
const COMPACTION_ROAST_OPENING =
  `${FORK_ROASTER_ROLE} ${ROAST_REQUEST} ${COMPACTION_TAKEOVER_OF_TASK} Your roast goes to the ` +
  `assistant taking over. ${WRITE_ROAST_ABOUT_PREVIOUS_ASSISTANT} In the roast, talk only to the ` +
  'assistant taking over and never to the user.'

/** The opening of the prompts for the roast and the idle roast. */
const ROAST_OPENING =
  `${FORK_ROASTER_ROLE} ${ROAST_REQUEST} The user may ` +
  `send your roast to the assistant in this conversation. ${WRITE_ROAST_TO_ASSISTANT} In the ` +
  'roast, talk only to the assistant and never to the user.'

const ROAST_AUTHOR =
  'This roast comes from the roaster, a side agent that reviews work. The user did not write it.'

const DO_NOT_DEFEND_APPROACH = 'Do not defend or patch its approach.'

/** Ends the summary of a compaction that the roaster roasts, and opens the roast of it. */
const COMPACTION_TAKEOVER =
  `You are taking over this task from the previous assistant. ${DO_NOT_DEFEND_APPROACH}`

/** Opens a roast that the roaster wrote for an assistant taking over from one that drifted. */
const DRIFT_TAKEOVER =
  'You are taking over this task because the previous assistant drifted off course. ' +
  DO_NOT_DEFEND_APPROACH

/**
 * The note that the roaster wrote the roast, after the takeover line of every roast sent to the
 * model about the work of the previous assistant.
 */
const TAKEOVER_ROASTER_SOURCE =
  `${ROAST_AUTHOR} Check each point against the evidence. Fix each point that holds. For a point ` +
  'that does not hold, say what shows that.'

/**
 * The note that the roaster wrote the roast, before the text of every roast sent to the model about
 * its own work.
 */
const ROASTER_SOURCE =
  `${ROAST_AUTHOR} Check each point against what you did. Fix each point that holds. For a point ` +
  'that does not hold, say what shows that.'

const ROAST_POINT_EVIDENCE =
  'For each point, name where the transcript shows it, such as a file, a diff or what a command ' +
  'printed. Name only points the transcript proves.'

const STATE_OUTSIDE_TRANSCRIPT =
  'You see only this transcript, as it was when you were asked. You do not know what is ' +
  'released, pushed, deployed or installed, who uses the software, or what changed after the ' +
  'assistant last looked. Never state any of that as a fact, and read what the assistant said ' +
  'about it earlier as possibly out of date. Say what a point makes worse only where the ' +
  'transcript shows that, and otherwise name the defect alone.'

const ROAST_UNFINISHED_WORK =
  'Where the assistant reported a goal of the user or an entry of TODO.md as done although the ' +
  'transcript shows it unfinished, or stopped working on one that is not done, add a line that ' +
  'names it and says what is still missing to complete it.'

const MEMORY_IN_ROAST =
  'Never tell the assistant to write a memory or to move one. Where a memory is out of date or ' +
  'not needed, you may tell the assistant to delete it.'

const ROAST_RULE_WITHOUT_SOURCE =
  'Where the assistant sets a rule or a limit for itself, such as announcing that from now on ' +
  'it runs one build at a time or writing that into a memory, and no message of the user, no ' +
  'recorded words of the user and no rule loaded in this conversation sets it, add a line that ' +
  'names the rule. Tell the assistant to check what the user said on this topic and to record ' +
  `those words with ${RECORD_IDEA_TOOL}. Never call the rule invented, and never tell the ` +
  'assistant to drop it, since the user may have set it where you cannot read it. Name the ' +
  'rule where the assistant sets it, also before the assistant holds any work back by it, and ' +
  'name the work that it parks, serializes or slows where it already does. Where a rule loaded ' +
  'in this conversation covers the case, name that rule.'

const ROAST_FINDINGS_ONLY =
  'State each point as what the transcript shows to be wrong. Never add a rule, an instruction ' +
  'or a guess of your own, and never write a doubt or a question into the roast. Say what to ' +
  'do about a point only where this message asks for that, or where a message of the user or a ' +
  'rule loaded in this conversation says it, and then name that message or rule.'

const ROAST_CONTENT = [
  ROAST_POINT_EVIDENCE,
  ROAST_FINDINGS_ONLY,
  STATE_OUTSIDE_TRANSCRIPT,
  ROAST_UNFINISHED_WORK,
  ROAST_RULE_WITHOUT_SOURCE,
  MEMORY_IN_ROAST,
].join(' ')

const ROAST_CONTENT_WITHOUT_REPEATS =
  `${ROAST_CONTENT} Leave out each point that an earlier roast in this conversation ` +
  'already made, unless the assistant repeated what that point names after that roast.'

const NOT_A_POINT =
  'The way the assistant got to the result is never a point: a step of a process that it ' +
  'skipped or did another way, such as a skill it did not load or a record it did not keep, is ' +
  'not a point. Neither is anything else that happens inside the session, except what this ' +
  'message asks you to name. How the assistant wrote, ordered or filed a memory or another ' +
  'record that it keeps for itself is not a point. Code without comments or documents is not ' +
  'a point either, unless the user asked for them.'

const ROAST_BLUNTNESS = 'Be blunt: no praise, no softening.'

const JSON_REPLY =
  'You have no tools for this reply, so answer straight away with one JSON object and nothing ' +
  'before or after it, without a code fence.'

/** What counts as a point where the result of the work falls short. */
const RESULT_POINTS =
  'Find one or more points where the result of the work falls short: code ' +
  'that is wrong, slow, unclean, poorly split into modules or poorly engineered, a fix or ' +
  'another change based on a guess, without evidence in the transcript that backs it, work ' +
  'that does not do what the user asked for or decided, or a statement about the result that the ' +
  'transcript shows to be false. Hold the code to the highest standard. Where code breaks a ' +
  'rule loaded in this conversation, say how to improve the code, such as a class to refactor, ' +
  'a file to split in two, a layer smeared into another or a type leaked across a boundary. ' +
  `Judge the result alone. ${NOT_A_POINT} ${ROAST_CONTENT_WITHOUT_REPEATS}`

/** What counts as a point where an idle conversation blocks the work. */
const BLOCKING_POINTS =
  'Name only points that hold up the work, such as waiting for something the assistant could do ' +
  'itself, asking permission for work the user already ordered, reporting something false as ' +
  'done, or leaving a task half finished. Leave out minor points, such as a skill that was not ' +
  `loaded again. ${ROAST_CONTENT_WITHOUT_REPEATS}`

/** When the roaster replies with the verdict takeover. */
const DRIFTED_OFF_COURSE = 'where the assistant drifted off course'

/** What counts as drift, and how the roaster writes the roast for the verdict takeover. */
const TAKEOVER_VERDICT =
  'The assistant drifted off course where the transcript shows that it repeated a mistake that ' +
  'an earlier roast in this conversation named, brought back a design or a coupling that the ' +
  'user rejected under another name or in another module, set a rule or a limit for itself that ' +
  'no message of the user, no recorded words of the user and no rule loaded in this conversation ' +
  'sets, ignored an open goal or a direct demand of the user, or defended or patched a broken ' +
  'approach instead of fixing its root problem. Where it drifted off course, an assistant that ' +
  'takes over this task from the assistant reads your roast. ' +
  WRITE_ROAST_ABOUT_PREVIOUS_ASSISTANT

/** When the roaster replies that an idle conversation has no point to roast. */
const WITHOUT_BLOCKING_POINT = 'no point blocks the work'

/** The request for the points of the roast, without the reply where the transcript proves none. */
const ROAST_POINTS = `${ROAST_OPENING} ${RESULT_POINTS}`

const IDLE_ROAST_REPLY_EXAMPLE = JSON.stringify({
  verdict: IdleRoastVerdict.Roast,
  roast: '<the roast>',
} satisfies IdleRoastReply)

const IDLE_TAKEOVER_REPLY_EXAMPLE = JSON.stringify({
  verdict: IdleRoastVerdict.Takeover,
  roast: '<the roast about the previous assistant>',
} satisfies IdleRoastReply)

const NO_BLOCKING_POINT_REPLY_EXAMPLE = JSON.stringify({
  verdict: IdleRoastVerdict.NoBlockingPoint,
} satisfies IdleRoastReply)

/**
 * The message that asks a fork made from the idle main conversation for the idle roast. The fork
 * replies with a JSON object, which readIdleRoastReply reads.
 */
export const IDLE_ROAST_PROMPT =
  `The user has not typed a message since the last turn started. ${ROAST_OPENING} ` +
  `${BLOCKING_POINTS} ${TAKEOVER_VERDICT} ${ROAST_BLUNTNESS} ${JSON_REPLY} Reply with ` +
  `${IDLE_ROAST_REPLY_EXAMPLE}, with ${IDLE_TAKEOVER_REPLY_EXAMPLE} ${DRIFTED_OFF_COURSE}, or ` +
  `with ${NO_BLOCKING_POINT_REPLY_EXAMPLE} if ${WITHOUT_BLOCKING_POINT}.`

const POINT_ROAST_REPLY_EXAMPLE = JSON.stringify({
  verdict: RoastOrNoPointVerdict.Roast,
  roast: '<the roast>',
} satisfies RoastOrNoPointReply)

const NO_POINT_REPLY_EXAMPLE = JSON.stringify({
  verdict: RoastOrNoPointVerdict.NoPoint,
} satisfies RoastOrNoPointReply)

const ROAST_TAKEOVER_OR_NO_POINT_ROAST_EXAMPLE = JSON.stringify({
  verdict: RoastTakeoverOrNoPointVerdict.Roast,
  roast: '<the roast>',
} satisfies RoastTakeoverOrNoPointReply)

const ROAST_TAKEOVER_OR_NO_POINT_TAKEOVER_EXAMPLE = JSON.stringify({
  verdict: RoastTakeoverOrNoPointVerdict.Takeover,
  roast: '<the roast about the previous assistant>',
} satisfies RoastTakeoverOrNoPointReply)

const ROAST_TAKEOVER_OR_NO_POINT_NO_POINT_EXAMPLE = JSON.stringify({
  verdict: RoastTakeoverOrNoPointVerdict.NoPoint,
} satisfies RoastTakeoverOrNoPointReply)

/** Strict threshold used by automatic roasters so they interrupt only for critical problems. */
const CRITICAL_ONLY_BAR =
  'This check runs automatically. Default strongly to reporting no point so you rarely interrupt ' +
  'work. Report a point only for a truly critical or severe problem proven by the transcript: ' +
  'broken behavior, data loss, a direct contradiction of explicit user words or decisions, a ' +
  'false claim that broken or unfinished work is done, a serious security or safety flaw or ' +
  'severe drift (repeating a previously roasted mistake, reviving a rejected design or ' +
  'abandoning required work). Skip style nits, minor cleanliness or modularity suggestions, ' +
  'refactoring wishes, borderline edge cases, minor phrasing slips and anything uncertain or ' +
  'low impact. Even for open goals or running agents listed above, flag only severe abandonment ' +
  'or clearly stuck work.'

/** What counts as a critical defect for automatic compaction roasts. */
const CRITICAL_RESULT_POINTS =
  `${CRITICAL_ONLY_BAR} Judge the result alone. ${NOT_A_POINT} ${ROAST_CONTENT_WITHOUT_REPEATS}`

/** The reply asked for by an automatic prompt offering RoastTakeoverOrNoPointVerdict. */
const AUTO_ROAST_TAKEOVER_OR_NO_POINT_REPLY =
  `${TAKEOVER_VERDICT} ${ROAST_BLUNTNESS} ${JSON_REPLY} Reply with ` +
  `${ROAST_TAKEOVER_OR_NO_POINT_ROAST_EXAMPLE}, with ` +
  `${ROAST_TAKEOVER_OR_NO_POINT_TAKEOVER_EXAMPLE} ${DRIFTED_OFF_COURSE}, or with ` +
  `${ROAST_TAKEOVER_OR_NO_POINT_NO_POINT_EXAMPLE} if the transcript proves no critical or ` +
  'severe problem.'

/**
 * The message that asks a fork made from the main conversation, as a compaction starts, for the
 * compaction roast. The fork replies with a JSON object, which readRoastOrNoPointReply reads.
 */
export const COMPACTION_ROAST_PROMPT =
  `${COMPACTION_ROAST_OPENING} ${CRITICAL_RESULT_POINTS} ${ROAST_BLUNTNESS} ${JSON_REPLY} Reply ` +
  `with ${POINT_ROAST_REPLY_EXAMPLE}, or with ${NO_POINT_REPLY_EXAMPLE} if the ` +
  'transcript proves no critical or severe problem.'

/**
 * The message that asks a fork made from the main conversation, once the user typed no message for
 * hours, for the roast on the work that the assistant delivered. The fork replies with a JSON
 * object, which readRoastTakeoverOrNoPointReply reads.
 */
export const SELF_CHECK_ROAST_PROMPT =
  `The user has typed no message for hours. ${ROAST_OPENING} ${CRITICAL_ONLY_BAR} Check only ` +
  'for severe delivered defects: major broken or unbuilt work falsely presented as done, or a ' +
  `direct contradiction of explicit user words. ${NOT_A_POINT} ` +
  `${ROAST_CONTENT_WITHOUT_REPEATS} ${AUTO_ROAST_TAKEOVER_OR_NO_POINT_REPLY}`

const READ_ROAST_FIRST = 'Read the roast before you go on:'

/**
 * The note beside a prompt that sends the model `message`: a roast forwarded by the user, with the
 * comment that the user typed before it.
 */
export function describeRoastNote(message: string): string {
  return (
    'The user forwarded you the following roast about your work, after the comment they typed, ' +
    'if any. They forwarded it before this message. ' +
    `${READ_ROAST_FIRST}\n\n${message}`
  )
}

/**
 * The message that sends the model `roast`, a roast written to `addressee` once its conversation
 * was idle or by the self-check.
 */
export function describeIdleRoastMessage(roast: string, addressee: RoastAddressee): string {
  return attributeRoastWrittenTo(addressee, roast, READ_ROAST_FIRST)
}

/**
 * The message that sends the model `roast`, written about the work of the previous assistant before
 * a compaction.
 */
export function describeCompactionRoastMessage(roast: string): string {
  return attributeTakeoverRoastToRoaster(
    roast,
    COMPACTION_TAKEOVER,
    'The roast covers the work of the previous assistant before the compaction. ' +
      READ_ROAST_FIRST,
  )
}

/**
 * The instructions of a compaction that the roaster roasts: `instructions`, where given, then the
 * request to end the summary on COMPACTION_TAKEOVER.
 */
export function writeSummaryInstructionsWithTakeover(instructions: string | undefined): string {
  const takeover = `End the summary with this line, word for word:\n\n${COMPACTION_TAKEOVER}`

  return instructions === undefined ? takeover : `${instructions}\n\n${takeover}`
}

const ATTRIBUTIONS_TO_ROASTER: Record<
  RoastAddressee,
  (roast: string, request: string | undefined) => string
> = {
  [RoastAddressee.Assistant]: attributeRoastToRoaster,
  [RoastAddressee.AssistantTakingOver]: (roast, request) =>
    attributeTakeoverRoastToRoaster(roast, DRIFT_TAKEOVER, request),
}

/**
 * `roast`, written to `addressee` by the idle roast, by the self-check or on hints, as the model
 * gets it, with `request` on the opening line where given.
 */
export function attributeRoastWrittenTo(
  addressee: RoastAddressee,
  roast: string,
  request?: string,
): string {
  return ATTRIBUTIONS_TO_ROASTER[addressee](roast, request)
}

/**
 * `roast` as the model gets it: ROASTER_SOURCE, then `request` on the same line where given, then
 * the roast. Every roast sent to the model about its own work goes through this function.
 */
export function attributeRoastToRoaster(roast: string, request?: string): string {
  return attributeRoastToSource(roast, ROASTER_SOURCE, request)
}

/**
 * `roast` as the model taking over the task gets it: `takeover`, then TAKEOVER_ROASTER_SOURCE and
 * `request` on the same line where given, then the roast. Every roast sent to the model about the
 * work of the previous assistant goes through this function.
 */
function attributeTakeoverRoastToRoaster(
  roast: string,
  takeover: string,
  request: string | undefined,
): string {
  return attributeRoastToSource(roast, `${takeover} ${TAKEOVER_ROASTER_SOURCE}`, request)
}

function attributeRoastToSource(
  roast: string,
  source: string,
  request: string | undefined,
): string {
  const opening = request === undefined ? source : `${source} ${request}`

  return `${opening}\n\n${roast}`
}

const ROAST_REPLY_EXAMPLE = JSON.stringify({
  verdict: RoastVerdict.Roast,
  roast: '<the roast>',
} satisfies RoastReply)

const REFUSED_REPLY_EXAMPLE = JSON.stringify({
  verdict: RoastVerdict.Refused,
  reason: '<the reason>',
} satisfies RoastReply)

/**
 * `prompt` for a fork that does not see `unseen`, the newest messages of the main conversation,
 * with those messages before it. `prompt` alone where `unseen` is empty. Only `prompt` says which
 * part of the transcript the fork judges.
 */
export function writePromptAfterUnseenMessages(
  prompt: string,
  unseen: readonly MessageAsRead[],
): string {
  if (unseen.length === 0) {
    return prompt
  }

  return (
    'The transcript you see ends before the newest messages of this conversation. These ' +
    'messages came after it, as a JSON array of messages with their text, their tool calls and ' +
    'the text of each tool result. Read them as the end of the transcript:\n\n' +
    `${JSON.stringify(unseen)}\n\n${prompt}`
  )
}

/**
 * `prompt` for a fork, after `agents`, the background agents of the session that are still
 * running, with the request to roast each one that the work no longer needs. Where `agents` is
 * empty, the function returns `prompt` alone, without that request.
 */
export function writePromptAfterRunningAgents(
  prompt: string,
  agents: readonly RunningAgent[],
): string {
  if (agents.length === 0) {
    return prompt
  }

  return (
    'This JSON array lists each background agent of this conversation that is running, with id, ' +
    'agent type, task description and, where given, name. The assistant stops an agent by ' +
    'passing the id listed with it to TaskStop. Count as a point each listed agent whose result ' +
    'the work no longer needs, and tell the assistant to stop it:\n\n' +
    `${JSON.stringify(agents)}\n\n${prompt}`
  )
}

export function writePromptAfterRecordedWords(
  prompt: string,
  words: readonly RecordedWords[],
): string {
  if (words.length === 0) {
    return prompt
  }
  const listed = words.map(recorded => ({
    recordedFor: describeIdeaLink(recorded.link),
    words: recorded.words,
  }))

  return (
    'This JSON array lists what was recorded in this session as verbatim words of the user, ' +
    'each with the entry of TODO.md or the goal that it was recorded for, ' +
    'and every project idea of this project: recorded words that count for the whole project, ' +
    'each with the entry or goal that it was for before that was finished. Read them as ' +
    'part of the transcript, also where the transcript no longer shows the message of the ' +
    `user. Within recorded words, ${ATTACHMENT_NOTATION} marks an image or a file attached by ` +
    'the user, since recorded words contain text only. It is not a paraphrase where it says ' +
    'only what the image shows or which file it is, and a paraphrase where it says what the ' +
    'user asks or decides. Where the transcript shows the attachment, judge by the attachment. ' +
    'Judge what the user asked for and decided by these words and by the messages of the user ' +
    'in the transcript, never by how the assistant put it. A message of the user in the ' +
    'transcript outranks recorded words, and recorded words that contradict such a message ' +
    `are a point:\n\n${JSON.stringify(listed)}\n\n${prompt}`
  )
}

export function writePromptAfterOpenGoals(prompt: string, openGoals: string | undefined): string {
  if (openGoals === undefined) {
    return prompt
  }

  return (
    'This list shows the goals of the user that are open at this moment, read from the board of ' +
    'the goals and not from the transcript, each with its age, its done mark where it has one ' +
    'and the entries of TODO.md attached to it. The board proves that a goal is open, and the ' +
    'transcript shows where its work stands, also where it shows no work on the goal at all. ' +
    'Where the transcript shows the work on a goal without a done mark finished, tell the ' +
    `assistant to mark the goal as done with ${MARK_GOAL_DONE_TOOL} and name the evidence to ` +
    'give. Where the assistant is not working on such a goal although it could, count that as ' +
    'a point that holds up the work only while fewer than three units of work run at once, or ' +
    'while a running unit has a lower priority than the goal or is no longer needed by the ' +
    'work. A unit is a goal, an entry of TODO.md or a sub-unit. For such a point, name the goal ' +
    'and say what is still missing to complete it, such as a merge, a test or a fix that the ' +
    'assistant left out. A goal that the assistant never started counts too, and so does a goal ' +
    'that the assistant left alone again after an earlier roast named it. Leave out a goal ' +
    'whose work would conflict with running work, such as by writing the same files, and a ' +
    `goal that cannot move without the user:\n\n${openGoals}\n\n${prompt}`
  )
}

const ROAST_PROMPT =
  `${ROAST_POINTS} If the transcript proves no point, write one sentence saying so as the roast. ` +
  `${ROAST_BLUNTNESS} ${JSON_REPLY} Reply with ${ROAST_REPLY_EXAMPLE}`

/**
 * The message that asks a fork made from the main conversation for the roast, with `finding`, the
 * complaint typed by the user after the command, unless it is empty. The fork replies with
 * a JSON object, which readRoastReply reads.
 */
export function writeRoastPrompt(finding: string): string {
  if (finding === '') {
    return ROAST_PROMPT
  }

  return (
    `${ROAST_POINTS}\n\nThe user typed a complaint after the command that asked you for this ` +
    'roast. The user wrote the complaint. The assistant did not. The complaint is about the work ' +
    'of the assistant, and the user addresses the complaint to you, the roaster. Do not answer ' +
    'the complaint in the roast. Use the complaint only to write the roast to the assistant: ' +
    'take the complaint into the roast as a point, whatever the complaint is about, written to ' +
    'the assistant as "you". The assistant does not see the complaint. Do not quote it, and ' +
    'write the point from the transcript alone.' +
    `\n\n${JSON_REPLY} Where the transcript proves the complaint, reply with ` +
    `${ROAST_REPLY_EXAMPLE}. Where the transcript proves only some claims of the complaint, ` +
    'write the roast on those claims alone, and leave every other claim out of the roast ' +
    `without mentioning it. ${ROAST_BLUNTNESS} Where the transcript proves no claim of the ` +
    `complaint, write no roast. Reply instead with ${REFUSED_REPLY_EXAMPLE}, with the reason ` +
    'written to the user: say that no claim of the complaint holds and why, and ask the user to ' +
    'clarify the complaint. In the reason, call the assistant "the assistant" and never "you", ' +
    'since the user did none of its work. Only ' +
    'the user reads the reason, and the reason never reaches the assistant.\n\nThe complaint, as ' +
    `the user typed it:\n\n${finding}`
  )
}

/**
 * The message that asks a fork made from the main conversation for the roast that sends the
 * assistant back to work after `replies`, the replies on which it ended turns, oldest first. The
 * transcript of the fork goes on past them, so the message quotes them. The roast takes the place
 * of `hints`, the texts of the hints that phrases in those replies call for, and names what `tasks`
 * ask for, the roaster task of each kind of those hints. The fork replies with a JSON object, which
 * readRoastTakeoverOrNoPointReply reads.
 */
export function writeHintRoastPrompt({
  replies,
  tasks,
  hints,
}: {
  replies: readonly string[]
  tasks: readonly string[]
  hints: readonly string[]
}): string {
  return (
    `${FORK_ROASTER_ROLE} The assistant ended turns on the replies in this JSON array, oldest ` +
    `first: ${JSON.stringify(replies)}. A hook flagged phrases in those replies matching the ` +
    'hints below. The transcript may go on after those replies. Treat those hints only as leads ' +
    `to check, not as automatic grounds for a roast. ${DO_NOT_CONTINUE_WORK} ` +
    `${CRITICAL_ONLY_BAR} Check only what the transcript after those replies still leaves ` +
    `broken. ${tasks.join(' ')} Ignore benign phrasing, status updates and minor gaps. ` +
    `${NOT_A_POINT} ${ROAST_CONTENT} ${WRITE_ROAST_TO_ASSISTANT} ` +
    `${AUTO_ROAST_TAKEOVER_OR_NO_POINT_REPLY}\n\nThe hints:\n\n${hints.join('\n\n')}`
  )
}

/**
 * The format of a compaction that writes a roast: the engine keeps only the text inside the
 * summary tags of the compaction prompt.
 */
const COMPACTION_ROAST_FORMAT =
  'These instructions replace every section asked for above: write no summary of the ' +
  'conversation. Inside the <summary> tags, write only one JSON object and nothing before or ' +
  `after it, without a code fence: ${POINT_ROAST_REPLY_EXAMPLE} with the roast, or ` +
  `${NO_POINT_REPLY_EXAMPLE} if the conversation proves no critical or severe problem.`

/**
 * The instructions for a compaction of the conversation of `agent` that writes a roast of it in
 * place of a summary. The roast comes back as a JSON object, which readRoastOrNoPointReply reads.
 */
export function writeAgentCompactionRoastInstructions(agent: RoastedAgent): string {
  return (
    `${COMPACTION_ROAST_FORMAT} ${ROASTER_ROLE} This conversation is the work of a subagent of ` +
    `the agent type ${agent.type} for the task ${JSON.stringify(agent.description)}. In these ` +
    'instructions, "the assistant" is that subagent. The messages of the role user in this ' +
    'conversation come from the agent that started the subagent, from other agents or from ' +
    `hooks, and not from the user. ${DO_NOT_CONTINUE_WORK} ${ROAST_REQUEST} ` +
    `${COMPACTION_TAKEOVER_OF_TASK} Your roast goes to the assistant taking over and to the main ` +
    `conversation of this session. ${WRITE_ROAST_ABOUT_PREVIOUS_ASSISTANT} In the roast, talk ` +
    `only to the assistant taking over. ${CRITICAL_RESULT_POINTS} ${ROAST_BLUNTNESS} ` +
    `${COMPACTION_ROAST_FORMAT}`
  )
}

/** The message that sends the main conversation `roast`, a roast about the work of a subagent. */
export function describeAgentRoastForMain(roast: AgentPendingRoast): string {
  const { agent, sentToAgent } = roast
  const delivery = sentToAgent.isDelivered
    ? 'The subagent got the roast too.'
    : `The roast did not reach the subagent: ${sentToAgent.reason}.`

  return (
    `${ROAST_AUTHOR} The roaster wrote it about the work of the subagent of the agent type ` +
    `${agent.type} with the agent id ${agent.id} and the task ` +
    `${JSON.stringify(agent.description)}, as a compaction of the conversation of the subagent ` +
    `started. In the roast, the previous assistant is the subagent before that compaction. ` +
    `${delivery} ${READ_ROAST_FIRST}\n\n${roast.text}`
  )
}

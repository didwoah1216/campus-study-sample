export interface ReminderTarget {
  studyId: number;
  title: string;
  deadlineIso: string;
  memberEmails: string[];
}

export function selectUpcomingDeadlines(
  targets: ReminderTarget[],
  now = new Date()
): ReminderTarget[] {
  const nowMs = now.getTime();
  const in24hMs = nowMs + 24 * 60 * 60 * 1000;
  return targets.filter((t) => {
    const d = new Date(t.deadlineIso).getTime();
    return d > nowMs && d <= in24hMs;
  });
}

export async function runReminderBatch(targets: ReminderTarget[]): Promise<number> {
  const due = selectUpcomingDeadlines(targets);
  let sent = 0;
  for (const item of due) {
    for (const email of item.memberEmails) {
      console.log(`[Reminder] To=${email} Study="${item.title}" Deadline=${item.deadlineIso}`);
      sent += 1;
    }
  }
  return sent;
}

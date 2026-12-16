export function calculateFlightMinutes(launchTime, returnTime, bonusOrPenalty = 0) {
  if (!launchTime || !returnTime) return 0;

  const [launchH, launchM] = launchTime.split(":").map(Number);
  const [returnH, returnM] = returnTime.split(":").map(Number);

  let startTotal = launchH * 60 + launchM;
  let endTotal = returnH * 60 + returnM;

  if (endTotal < startTotal) {
    endTotal += 24 * 60;
  }

  const diff = Math.max(0, endTotal - startTotal);
  return diff + Number(bonusOrPenalty || 0);
}

export function formatMinutesToDuration(totalMinutes) {
  const safeMins = Math.max(0, Number(totalMinutes || 0));
  const hours = Math.floor(safeMins / 60);
  const mins = safeMins % 60;
  return `${hours} گھنٹے ${mins} منٹ`;
}

export function buildLeaderboard(participants, dailyLogs) {
  const totalsByParticipant = {};

  for (const log of dailyLogs) {
    const pid = log.participantId;
    if (!pid) continue;
    const pts =
      typeof log.dayTotalMinutes === "number"
        ? log.dayTotalMinutes
        : calculateFlightMinutes(log.launchTime, log.returnTime, log.bonusOrPenalty);

    totalsByParticipant[pid] = (totalsByParticipant[pid] || 0) + pts;
  }

  return participants
    .map((p) => {
      const totalMinutes = p.isDisqualified ? 0 : (totalsByParticipant[p.id] ?? p.totalFlightMinutes ?? 0);
      return {
        ...p,
        totalMinutes,
        formattedDuration: formatMinutesToDuration(totalMinutes),
      };
    })
    .sort((a, b) => {
      if (a.isDisqualified !== b.isDisqualified) {
        return a.isDisqualified ? 1 : -1;
      }
      return b.totalMinutes - a.totalMinutes;
    })
    .map((item, index) => ({
      ...item,
      rank: index + 1,
    }));
}

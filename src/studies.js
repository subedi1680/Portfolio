export const studies = {
  jobbridge: {
    name: 'JobBridge',
    title: 'From browsing jobs to tracking applications',
    problem: 'A job seeker comparing roles across Nepal needs to know the salary, location, and working arrangement before opening a listing. Once they apply, they need a reliable record of what they sent.',
    role: 'I built the job search, shortlist, and application flows in React and connected them to an Express API. I put pay ranges and work arrangements directly on the cards so candidates can compare roles side by side.',
    decision: 'Preventing duplicate applications',
    challenge: 'A candidate can submit the same application from two tabs. Disabling the button only protects one tab. I added a unique MongoDB index on the job and applicant pair. The index excludes withdrawn applications, so candidates can reapply without erasing their earlier submission.',
    result: 'The guest demo focuses on the search experience. Filter by work arrangement, save two roles, then open Saved to compare them. Each guest has a private shortlist. Applying and tracking an application are part of the full platform.',
  },
  chautari: {
    name: 'CHAUTARI',
    title: 'A gathering place for local conversations',
    problem: 'A chautari is a place to pause and talk in Nepal. Our team at Gandaki College of Engineering and Science wanted to bring that feeling online. The challenge was helping readers find a conversation without losing their place in the feed.',
    role: 'I worked on the community portal with my college team. For the public demo, I built the topic filters, discussion search, and inline replies. On phones, the topic list becomes a horizontal strip so the first post stays in view.',
    decision: 'Loading replies when a reader opens a thread',
    challenge: 'Fetching every reply up front would make readers wait for conversations they might never open. The feed shows reply counts first. When a reader opens a thread, React fetches the replies and keeps them by post ID so reopening the thread feels immediate.',
    result: 'Choose Technology, open a reply, then switch topics and come back. The replies stay with the right post. Guests can also react privately while everyone sees the same sample discussions.',
  },
  ematadan: {
    name: 'eMATADAN',
    title: 'Making a practice election easy to follow',
    problem: 'Voting is a short interaction with an important final step. Voters need to see which candidate they selected, whether the ballot counted, and what happened to the totals.',
    role: 'I designed the voting flow and candidate management screens and built the original PHP and MySQL application. For the portfolio, I built a separate practice election that works without registration or personal information.',
    decision: 'Keeping each practice ballot independent',
    challenge: 'A shared demo tally would let one visitor change another visitor’s results. The practice version stores a separate candidate list and tally in each PHP session. After a vote, the server records the choice and redirects to the results so refreshing the page cannot add another vote.',
    result: 'Choose a club representative and cast a practice ballot. The results highlight your choice and show the updated counts and percentages. Reset starts a fresh election for your session.',
  },
}

// What's new, as the league pages show it: newest release first. Written for
// the people using the extension, in their words: what they can now do, never
// how it is built.
//
// An entry is keyed by the day its release was cut, in UTC, as year.month.day:
// the first three numbers of that release's version. A release with nothing new to
// say adds none and rides under the latest one.
globalThis.BADGER_NOTES = [
    {
        v: '2026.12.20', when: 'December 20, 2026', title: 'Playoff byes, both brackets beside the scoreboard, and every D/ST point explained',
        items: [
            'A team on a playoff bye no longer shows as playing another team on a bye. On your bye week the Scoreboard says where the bye takes you, your seed, that this week’s points don’t count, and who your next game could be against, down to which results decide it.',
            'In the playoffs, the <b>Matchups</b> list beside the scoreboard splits the games into the <b>Playoffs</b> and the <b>Toilet Bowl</b> (or Consolation), with the round, each team’s seed, the placement games and each bye on one line.',
            'Opponent ranks are now counted in your league’s scoring from week 5, so a league that scores a D/ST’s tackles for loss or three-and-outs ranks defenses by them too. Point at a rank, on the Scoreboard, your roster, the player card or the <b>Opp</b> weeks, for what is behind it: where it sits among all 32 teams, what it gives up a game against the average, how far under or over their usual its opponents score, and what that leaves for this player.',
            'A D/ST’s points now read in two parts: <b>plays</b> (sacks, takeaways, tackles for loss and the like) and <b>allowed</b> (the points and yards it gave up). Point at them for every stat with its points, adding up to the total.',
            'In the play log, a D/ST’s play names the team that had the ball and says what scored: <b>Forced fumble +1 · Fumble recovered +1</b>.',
            'The game view lists each team’s D/ST with its players. The play by play keeps one height, with the drive’s plays scrolling inside it.',
            'League › Standings › <b>Record</b> has a <b>Streak</b> column after W–L: each team’s run of wins or losses. Click its header to sort by it.',
            'The week lists name each playoff round beside its weeks, and the weeks with no league game. They open on your week, and once your bye is certain they say so.',
            'Home’s standings card puts your playoff race in one line on top, with who to root for, and the whole race has its own <b>Playoff race</b> tab, so the standings and schedule are no longer pushed down the page.',
            'The bracket no longer breaks team names mid-word in a narrow window, and puts the title chances under the bracket when it runs out of room.',
        ],
    },
    {
        v: '2026.12.14', when: 'December 14, 2026', title: 'The playoffs as a bracket, and each player’s run of opponents',
        items: [
            'League › Standings › <b>Playoffs</b> can show the playoffs as a bracket: pick <b>As: Bracket</b>. Before the regular season ends it is drawn from the current seeds, or from the standings as projected; after it, from Sleeper’s own bracket. Each game goes to the side projected to score more, all the way to a projected champion, with each side’s chance of winning beside it and every team’s chance of the title on the right.',
            'Click a team in the bracket to pick it to win, and the rounds after follow; click it again to take the pick back. Where your league re-seeds each round, the bracket says so, and why each re-seeded game is paired the way it is.',
            '<b>Rest of season</b> now ends at your league’s championship week, not the NFL’s week 18, everywhere it is used. Players › Proj has a <b>Playoffs</b> period: the playoff weeks still to come, added up.',
            'Under Proj over more than one week, such as Playoffs or Rest of season, the <b>Opp</b> column shows each of those weeks: the opponent, and how it ranks against his position this season, a game (1st gives up the fewest). Click the header to sort by the softest run. Over more than four weeks it becomes a strip, with how many of the games are tough and how many soft.',
            'The player card’s <b>Opp</b> column gives each opponent’s rank against his position, and the weeks ahead say <b>tough</b> or <b>soft</b> in words.',
            'Adding or claiming a player with a full roster no longer picks who to drop for you: the drop starts empty until you choose.',
            'League › Standings › <b>Points</b> starts with <b>PF</b>, every point your team has scored this season. The column that was <b>σ</b> is now called <b>Spread</b>.',
            'A player who is Out this week now counts in his team’s projections for the weeks after it, when Sleeper projects him to play. Only injured reserve, PUP or a suspension still leaves him out.',
        ],
    },
    {
        v: '2026.12.12', when: 'December 12, 2026', title: 'The playoff race, and the last four weeks as they were',
        items: [
            'Home has a <b>Playoff race</b> card: what your team needs to get in, win your division or earn a bye, in plain lines, with a small grid of how your game and the other game that matters most could end. Your division follows; <b>Whole league</b> opens the rest. Before the last week it gives each team’s magic numbers instead, and who to root for.',
            'The player card has a <b>History</b> tab: the teams he has been on this season, week by week, and every move, drafted, claimed, added, dropped or traded, with the team and the date. <b>News & moves</b> is now just <b>News</b>.',
            '<b>Last 4 weeks</b> now means the last four weeks of the NFL season, not a player’s last four games. A game he missed counts as 0 and his bye is left out, so a player back from a month on the sidelines no longer reads like his old self. <b>2 of 4</b> under his points says how many of his team’s games he played.',
            'Under Last 4 weeks, Players and your roster have a <b>Weeks</b> column: his four weeks as four small bars, with a line at his points per game, so you can see whether one big week is holding his average up. A dashed box is a game he missed; a dot is his bye.',
            'League › <b>Standings</b>: click any column’s header to sort the table by it, and again for lowest first. Click <b>Team</b> to go back to the standings order.',
        ],
    },
    {
        v: '2026.12.6', when: 'December 6, 2026', title: 'Who has the ball, and what each play did to your game',
        items: [
            'In <b>NFL games</b>, the list of games shows a football beside the team with the ball and the time left in the quarter, and under it the down, or <b>Kickoff</b>, with <b>RED ZONE</b> inside the 20. The field over the play by play uses the same football.',
            'The play by play puts each play’s yards under its down and spot, with where the ball ended up: <b>14 yds → CLE 41</b>.',
            'A new <b>Your game</b> column beside the play by play shows what each play did to your matchup: your players’ points, your opponent’s, and how far it moved your chance of winning. It shows for games with your starters or your opponent’s.',
            'The <b>Matchups</b> list beside the scoreboard shows each game’s chances: a small line of how the week has gone, and both teams’ chance of winning. On a window narrower than 1600 pixels it lists the teams by name instead of by picture.',
            'Home › <b>Schedule</b> has a team field: pick any team in the league to see its schedule. A game against you shows your team in teal.',
            'The switch on Home’s standings that counts this week no longer moves the columns when you flip it.',
            'In chat, a long message you are writing keeps its size and your place in it while the scores update during games.',
        ],
    },
    {
        v: '2026.12.1', when: 'December 1, 2026', title: 'The details of every past trade',
        items: [
            'Trades › <b>History</b> opens each past trade: what each team got, players and picks, with the points each player has scored in his new team’s lineup <b>since</b> the trade beside his <b>RoS</b> projection. <b>So far</b> says which side is ahead and by how much. The newest trade starts open; click any other to open it.',
            'A traded draft pick shows the player taken with it, counted from week 1, and a player since dropped or traded on says so.',
            'While games are on, a page that redraws just as the scores update no longer drops the D/ST points-allowed and yards-allowed scoring for a moment.',
        ],
    },
    {
        v: '2026.11.29', when: 'November 29, 2026', title: 'Tiebreaks, under the magic number',
        items: [
            'In the <b>Playoffs</b> view, a team whose spot comes down to a tie on record says so under its magic number: <b>tiebreak</b>, the spot the tie decides (a division title, a wild card, a bye or a seed) and the points-for gap that breaks it, + ahead or − behind. Point at it for every tie the team is in, and where Sleeper’s projections put that gap by the season’s end.',

        ],
    },
    {
        v: '2026.11.28', when: 'November 28, 2026', title: 'Standings, in four views',
        items: [
            'League › Standings has four views: <b>Playoffs</b>, <b>Record</b>, <b>Points</b> and <b>Managers</b>.',
            '<b>Record</b> now also shows what Luck did: the wins your scoring earned against the wins you have, how well the opponents you drew scored, and your unluckiest week.',
            '<b>Points</b> switches between the scoring <b>Table</b> and the week-by-week points <b>Race</b>.',
            'The dot at the end of a win probability line stays round on a wide window.',
        ],
    },
    {
        v: '2026.11.25', when: 'November 25, 2026', title: 'Magic numbers, and who has clinched or is out',
        items: [
            '<b>Playoffs</b> in League › Standings has a <b>Magic #</b> column: how many more wins put each team in, whatever else happens. It says <b>clinched</b> once a team is in, <b>needs help</b> when winning out is not enough on its own, and <b>eliminated</b> when no seat is left. Your own number is on your standings line.',
            'A letter beside the seed on every standings view and on Home’s standings: green <b>x</b> clinched a seat, <b>y</b> clinched the division, <b>z</b> clinched a bye, red <b>e</b> eliminated. The key is under the table.',
            'With <b>Week N as projected</b> switched on, the Playoffs view counts this week at its projected finals too: the odds, the magic numbers, the seeds and what next week is worth.',
            '<b>Points race</b>, a new standings view: every team’s points for, week by week, as points behind first, place in points or against the league average, up to today or on to the end of the season by Sleeper’s projections.',
            'The Scoreboard’s game cards show <b>PROJ</b> beside <b>ACT</b>, the game’s state at the top left, each side’s chance to win through the week in a strip, and each team’s record, place and players still to play.',
            'Your matchup’s score card starts with the game’s state (LIVE, players to play, or FINAL) where its title was, and its row is shorter.',
            'Head to head: a face is ringed in colour only while his game is on, and grey before kickoff. Each row lines up along its first line, position and team sit on a line of their own under the name, and a name too long for its space becomes an initial and surname.',
            'A starter who won’t play is marked the way an empty slot is, and his face stays in line with everyone else’s.',
            'On a narrower window the league’s other games stay beside yours in the slim rail, and the row with <b>Matchups</b> and <b>NFL games</b> stays in view as you scroll.',
            'D/ST points in the play by play now match Sleeper’s on fumbles, blocked kicks and return touchdowns.',
            'The standings no longer put tags such as “boom-bust” after team names; the Luck and Manager skill views carry those numbers.',
            'Tabs no longer show a stray scrollbar on Windows or in a copied card.',
        ],
    },
    {
        v: '2026.10.31', when: 'October 31, 2026', title: 'Trade for a player, right from his card',
        items: [
            'A player on another team has <b>Trade for him</b> on his card: the best offers his team comes out even on or gains from, each with what it does to your playoff odds and a <b>Propose</b> button.',
            '<b>Trade for</b> in Trades › Ideas: type a name and every offer that lands him is listed, the ones his team would take first and hard sells folded underneath. The top says where his team stands, what it plays for and who would replace him.',
            'Offers that come to the same thing show once, as the simpler one: a player who would only sit on a bench no longer makes a second idea.',
            'A long-shot team, under 25% to make the playoffs, counts as a hard sell only when a trade costs it more than a point a week.',
            'Trade and playoff odds no longer stay blank when the page opens before everything has loaded.',
        ],
    },
    {
        v: '2026.10.28', when: 'October 28, 2026', title: 'Pick your trade partners, and odds on every trade you build',
        items: [
            '<b>Trade partners</b> in Ideas opens a list with a box for every team: tick the ones you would trade with, or press <b>All teams</b>, <b>No teams</b> or <b>Leave out my division</b>. It is remembered for each league.',
            'Show two-team or three-team trades, and show or hide hard sells. Ideas are listed by how much they raise your odds, biggest first.',
            'While Ideas plays out the season, a bar shows how far along it is, and <b>Run again</b> plays it out once more.',
            '<b>Full view</b> lists every idea in one column, each trade beside its odds.',
            '<b>Propose a trade</b> shows each side’s playoff and title odds under its name, and what the trade does to them as you build it. The rosters scroll in their columns, so Send stays in view.',
            'A three-team offer shows every part of the trade, not only what you send and get.',
            'A long warning on one of your claims wraps onto a second line instead of running under the bid.',
        ],
    },
    {
        v: '2026.10.26', when: 'October 26, 2026', title: 'Trade ideas, judged by your chances',
        items: [
            'Trades has a new part, <b>Ideas</b>: trades across the whole league that raise your chances of making the playoffs or winning the title, including two for one either way and three-team trades.',
            'Each idea shows both sides’ playoff and title odds before and after, what the other team is playing for, and each player’s usual week, from a bad one to a good one. The odds come from playing out the rest of the season, every player’s ups and downs included, thousands of times.',
            '<b>Rank by</b> playoff odds or title odds; it starts from where you stand. A trade that lowers the other side’s odds stays in the list, marked as a hard sell.',
            '<b>Propose</b> opens the trade screen with both sides filled in. A three-team trade goes to both managers as one offer.',
            'Offers you send or receive now show what they do to each side’s playoff and title odds.',
        ],
    },
    {
        v: '2026.10.25', when: 'October 25, 2026', title: 'A Breakdown tab for your matchup, and NFL games by drive',
        items: [
            'Your matchup has two tabs. <b>Live</b> is the page you know. <b>Breakdown</b> adds over and under performers in your game, who has moved the win odds most, where each side’s points came from, big plays and the red zone, how your score stacks up across the league, bench points and the best possible lineup, and your record against this opponent in every season.',
            'Win probability has a third view, <b>Projected</b>: each side’s projected final through the week.',
            'Head to head shows each player’s face, ringed by his game clock: a full ring before kickoff that empties as his game runs. A <b>Positions</b> view adds up each position, with the flex as its own; press one to see its players.',
            'The league’s other matchups sit in a rail beside yours, with <b>All matchups</b> at the top. On a narrower window the rail shows each team’s avatar and score, and the play log leaves out its Score now column to make room.',
            '<b>NFL games</b> lists every drive beside the plays of the one you open, with its plays, yards, time and starting spot, and what each play gained.',
            'The field is drawn to scale: ten-yard bands, yard numbers, midfield and both red zones. Between a score and the kickoff, it says who kicks off.',
            'Player names in the play by play are in bold: teal for yours, blue for your opponent’s.',
            'Touchbacks and two-point tries no longer count as drives of their own.',
        ],
    },
    {
        v: '2026.10.24', when: 'October 24, 2026', title: 'NFL games, rebuilt, and player nicknames',
        items: [
            '<b>NFL games</b> puts the play by play right under the score: one drive at a time, newest play first, with earlier drives a press away and a list of every drive.',
            'Each team’s players are grouped by position. <b>Points</b> draws each player’s projection on his points bar, so you can see who is running hot or cold; <b>Box score</b> lines every position up on one grid, and a header sorts it.',
            'The fantasy points on each play carry the player’s face, and Scoring sits beside Team stats.',
            'Player nicknames: the name his team gave him shows under his name on his card and on the Team roster. Name your own players from their card. Sleeper posts a new nickname in league chat.',
            'A back-up on a waiver claim is one rule: <b>if no spot is open, drop this player and bid this much</b>. Each rule is exactly one claim in Sleeper.',
            'A claim that can fail says every reason, such as no open spot and no money left, and its fix covers both.',
            'The Team page has one lineup button. Its window lists every check (empty slots, byes, players out or questionable, the flex, your best lineup) as passing or needing a fix. Keep a questionable player in when you mean to, and the check stays quiet.',
            'Byes now show in <b>Weeks ahead</b>.',
            'During games, Over / under performers compares each player to where his projection says he should be by now, and a D/ST waits for the final whistle.',
            'The live game line on your roster wraps instead of being cut off, and the Players quick filters and roster arrows keep working while games are on.',
        ],
    },
    {
        v: '2026.10.14', when: 'October 14, 2026', title: 'Waiver claims that say what will happen',
        items: [
            '<b>Transactions</b> is two tabs under one search box: <b>Waivers & Adds</b> (your claims, ideas for who to add, and history) and <b>Trades</b> (offers and history).',
            'One row per player you claim, with your bid and your drop right in the row. Change who a claim drops, or drop nobody, without filing it again.',
            'Add a condition when you want one: a back-up drop if no spot is open, a back-up bid if you are out of FAAB by then, or a second choice if you miss your first. The × on a condition takes it out.',
            '<b>What will happen</b> plays out every way the waiver run can go, money, open spots and drops already gone, and says it in sentences. A claim that can fail is flagged on its row, with one press to fix it.',
            'Change the order of claims at the same bid with the arrows beside them.',
            'History says what happened to each player in the last run, for you or the whole league.',
            'Choosing a drop lists your whole roster, fewest rest-of-season points first, with each player’s bye, this week’s projection and rest of season.',
            'Commissioners: a trade both teams accepted waits under <b>Trades › Review</b>, and on Home, until the review ends. Approve it now or veto it from there.',
            'Bench a starter with nobody coming in.',
            'Home’s top bar lists only what needs doing; your claims stay in Transactions.',
            'D/ST points in the matchup’s play-by-play now match Sleeper’s on forced fumbles, blocked kicks and return touchdowns.',
        ],
    },
    {
        v: '2026.10.12', when: 'October 12, 2026', title: 'Numbers that say where a player stands',
        items: [
            'A new top bar: the pages on the left, <b>Transactions</b> and <b>Chat</b> as buttons on the right, and a <b>Badger</b> menu in the corner for the layout switch, What’s new and feedback. The week picker moved onto the pages that use it.',
            '<b>Usage</b> on Team and Players is one table with the same columns in the same places for every position, led by <b>OPP PTS</b>: what a player’s share of his offence is usually worth in your league’s scoring. Point at a column header for what it means and how this season’s players at his position compare.',
            'Every usage number is drawn by where it ranks at his position: bold for the top group, plain for a starter in your league, grey and dim below that. Point at a number for his exact rank, and stay there to see his season week by week against the top group, a typical starter and the middle of his position.',
            'A rate such as yards per target is ranked only with enough work behind it, so one long catch no longer looks like the best in the league.',
            'Two quick filters on Players: <b>Underperforming</b>, a starter’s opportunity without the points yet, and <b>Overperforming</b>, late picks scoring well above their workload.',
            'Standings can count the week in progress as it is projected to finish. <b>Week N as projected</b> gives each game to the team projected to win it, not to the one ahead on the scoreboard with fewer players left.',
            'An injury designation keeps up during the games: a player ruled out mid-game shows as Out without reloading the page.',
            'The Scoreboard link says <b>LIVE</b> while games are on, overtime plays read OT, and the play log runs in the order the plays happened.',
            'Transactions and Chat open under the top bar, so the bar and its menus stay in reach.',
            'On your roster, the Insight column shows with projections, where it helps set a lineup. Actual and Usage give its room to the numbers.',
        ],
    },
    {
        v: '2026.10.8', when: 'October 8, 2026', title: 'Claims, adds and trades in one place',
        items: [
            'A <b>Transactions</b> tab (⇄) next to Players: your claims and trade offers, what’s waiting on you, and the league’s waiver results and trades.',
            'Claim or add a player from anywhere. One card shows your bid, who else wants him, what the move does to your week and your season, and your whole roster to drop from.',
            '<b>Just dropped</b>: players other teams let go who are on waivers now, one click to claim.',
            'Once a player’s game has kicked off he shows as a claim, not an add, until your league’s waivers run — with the day and time on the button.',
            'Cancel a trade offer you sent, right from its card.',
            'Switch between this layout and Sleeper’s own with the toggle in the top right.',
            'Copy any card as a picture with the button in its corner, your league and the time underneath, ready to paste into the group chat.',
            'Point at the win-probability line to see each play: the score right after it, and how far it moved the chance to win. Biggest plays and Latest plays show the score right after each play too.',
            'The player card leads with four numbers by your league’s scoring, each with his rank at his position: the season, this week, next week and the rest of the season. Under the newest story, his whole season runs week by week, played and still to come, and <b>News & moves</b> keeps his last ten stories. On <b>Usage</b>, every row draws his whole season week by week beside the numbers, with his last four games shaded.',
            'League standings can show the week in progress as it stands: turn on <b>Week N as it stands</b> and every column counts this week as if it ended now, with who moved and who crosses the playoff line.',
        ],
    },
    {
        v: '2026.9.15', when: 'September 15, 2026', title: 'Lineups that count, and a better Scoreboard',
        items: [
            'Lineup changes save to the week Sleeper scores, so a swap made here always counts.',
            '<b>Late flex</b> puts your latest kickoffs in the flex slots, and an unused bench spot shows as a row you can fill.',
            'The Scoreboard splits into your league’s matchups and the NFL games, with your own game one click away.',
            'The play log shows the score after every play and both teams’ chances to win, in the order the plays were run.',
            'League chat updates live, shows GIFs and older messages, and shows roster moves and waiver results as ADD and DROP cards.',
            'The week turns the morning after its last game, not at the final whistle.',
        ],
    },
    {
        v: '2026.9.14', when: 'September 14, 2026', title: 'Live Sundays',
        items: [
            'Plays, stat lines and game clocks update as they happen.',
            'The NFL games on one screen, with what each play meant for your fantasy players.',
            'FINAL only once every game of the week is over.',
        ],
    },
    {
        v: '2026.9.12', when: 'September 12, 2026', title: 'The whole league on one screen',
        items: [
            'Every matchup of the week at once, with each team’s chance to win and the plays that moved it.',
            'League chat and your direct messages together in one drawer.',
            'The news feed names its source, links the story, and lets you mute a source you don’t want.',
            'A League page with the standings, the playoff picture and the draft.',
            'Adding a player shows what it does to your week and your season, with the byes ahead.',
        ],
    },
];

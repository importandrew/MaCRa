// en holds the English texts, the reference for every other language: its
// shape (keys and nesting) is what each translation must match, see Messages.
//
// Keys are grouped by screen or component. Plurals use i18next suffixes
// (`_one`, `_other` in English; Russian also has `_few` and `_many`) and are
// called as t('key', { count }). Interpolation: {{name}}.
const en = {
  header: {
    events: 'Events',
    logIn: 'Login',
    userMenu: 'User menu',
    profile: 'Profile',
    settings: 'Settings',
    guide: 'Guide',
    logOut: 'Log Out',
    noEventSelected: 'No event selected',
    selectEvent: 'Select event',
    switchEvent: 'Switch event',
  },
  noGame: {
    noneTitle: 'No game right now',
    noneText: 'Start a new game or look at your last one.',
    waitingTitle: 'The tour has not started yet',
    waitingText:
      'Your table will appear here when the referee publishes the seating.',
    betweenToursTitle: 'The tour is finished',
    betweenToursText:
      'Wait for the seating of the next tour: your table will appear here.',
    allToursTitle: 'All tours are played',
    allToursText: 'Wait for the organizer to finish the tournament.',
    gameOverTitle: 'Your game in this tour is over',
    gameOverText: 'Wait for the tour to finish.',
    replacedTitle: 'A substitute is playing at your seat',
    replacedText: '{{name}} is playing at your table now.',
    withdrawnTitle: 'You withdrew from the tournament',
    withdrawnText: 'Your played games stay in the rating.',
    finishedTitle: 'The tournament is finished',
    finishedText: 'The standings are in the rating.',
    openTable: 'Open the table',
  },
  landing: {
    rating: 'Rating',
    liveGames: 'Live games',
    finishedGames: 'Finished games',
    loginToPlay: 'Login to play',
    selectEventToPlay: 'Select event to play',
    loading: 'Loading...',
    currentGame: 'Current game',
    newGame: 'New game',
    lastGame: 'Last game',
    playedGames: 'Played games',
    eventFinished: 'The event is finished',
    notAPlayer: 'You are not a player in this event',
  },
  settings: {
    title: 'Settings',
    language: 'Language',
    tableFontSize: 'Table Font Size',
    tableFontSizeOption: {
      S: 'S',
      M: 'M',
      L: 'L',
    },
  },
  common: {
    loading: 'Loading...',
    error: 'Error',
    tryAgain: 'Try again',
    forbidden: 'Forbidden',
    noAccessToEvent: 'You do not have access to this event.',
    noAccessToGame: 'You do not have access to this game.',
    goHome: 'Go home',
    cancel: 'Cancel',
    save: 'Save',
    refresh: 'Refresh',
    close: 'Close',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    clearField: 'Clear {{field}}',
    atLeast: '{{field}} should be {{min}} or higher',
  },
  // crash is the page shown after a render error.
  crash: {
    title: 'Something went wrong on this page',
    hint: 'Reload the page or go home. If it happens again, send us the text below.',
    reload: 'Reload',
  },
  errors: {
    sessionExpired: 'Session expired',
    logInAgain: 'Please log in again.',
    loginRequired: 'Login required',
    logInToContinue: 'Please log in to continue.',
    withMessage: 'Error: {{message}}',
    network: 'Error: network request failed',
    logoutNetwork: 'Network error during logout: {{error}}',
  },
  // apiErrors word the server's error codes (backend models.Errors); some
  // name a player. Keys are the codes as the server sends them.
  apiErrors: {
    unknown: 'Something went wrong. Please try again.',
    internal: 'Something went wrong on the server. Please try again.',
    somePlayer: 'A player',
    invalid_request: 'The request is invalid. Reload the page and try again.',
    login_required: 'Please log in to continue.',
    session_expired: 'Session expired. Please log in again.',
    bad_credentials: 'Email or password is incorrect',
    user_not_in_players: 'Pick yourself as one of the players',
    invalid_round: 'The round result is invalid',
    invalid_penalty: 'The penalty is invalid',
    invalid_players: 'Pick four different players',
    no_rounds: 'There are no rounds to undo',
    too_late: 'Too late to undo: the game ended more than an hour ago',
    empty_name: 'Name is required',
    long_name: 'Name is too long',
    empty_email: 'Email is required',
    long_email: 'Email is too long',
    invalid_email: 'Email is not a valid address',
    empty_password: 'Password is required',
    long_password: 'Password is too long',
    missing_player_role: '{{name}} is not a player in this event',
    game_not_in_event: 'This game is not in this event',
    invalid_event_type: 'Invalid event type',
    invalid_visibility: 'Invalid visibility setting',
    long_event_name: 'The event name is too long',
    long_description: 'The description is too long',
    invalid_game_status: 'Invalid game status',
    invalid_auth_token: 'The link is invalid or has expired',
    event_forbidden: 'You have no access to this event',
    email_not_verified: 'Email is not verified',
    game_not_found: 'Game not found',
    player_not_found: 'Player not found',
    game_not_live: 'The game is not live',
    game_not_ended: 'The game has not ended yet',
    event_not_found: 'Event not found',
    log_changed:
      'The game has changed since you opened it. Check the log and try again.',
    player_in_another_game:
      '{{name}} is still in another game. Wait until it ends.',
    invite_not_found: 'This invite link doesn’t work',
    invalid_role: 'The roles are invalid',
    not_member: 'This user is not a member of the event',
    player_role_in_game:
      '{{name}} is playing a game right now. Change the player role after it ends.',
    owner_not_removable: 'The owner can’t be removed from their event',
    member_in_current_game:
      '{{name}} is playing a game right now. Remove them after it ends.',
    event_already_finished: 'The event has already finished',
    game_has_rounds:
      'A round has been entered: only a referee can abort the game now.',
    event_has_ongoing_games:
      'The event has games in progress. Finish or abort them first.',
    invalid_event_settings: 'The settings are invalid',
    invalid_game_rules: 'The rules are invalid',
    event_rules_frozen:
      'The event already has games: its rules can no longer change.',
    request_not_found: 'The request is gone: it was withdrawn or answered',
    requests_closed: 'The event doesn’t take requests to join',
    request_declined: 'Your request to join was declined',
    already_member: 'You are already a member of this event',
    event_full: 'The event has no places left',
    invalid_player_limit: 'The player limit must be at least 1',
    invalid_tournament_settings: 'The tournament settings are invalid',
    not_tournament: 'This is for tournaments only',
    not_substitute: 'This member isn’t a substitute of the tournament',
    too_many_substitutes: 'More substitutes than the tables need ({{missing}})',
    already_seated: 'They already sit at that seat',
    player_and_substitute: 'A member can’t be both a player and a substitute',
    participants_closed:
      'The first tour has started: players can’t be added or removed any more (a player withdraws instead)',
    tournament_not_started: 'The tournament hasn’t started yet',
    no_players: 'The tournament has no players yet',
    not_participant: 'This user has no participant number',
    not_drawn: 'Draw the participant numbers first',
    tour_in_progress:
      'A tour is in progress: the next one waits until it is finished',
    tour_open:
      'A tour is published or live: finish or abort it before finishing the tournament',
    all_tours_played: 'All tours have been played',
    tables_incomplete: '{{missing}} players are missing for whole tables',
    tour_not_found: 'No published seating to cancel',
    seating_file_empty: 'The file has no tables',
    seating_file_row:
      'Line {{line}}: expected six whole numbers from 1 — tour, table, east, south, west, north',
    seating_file_table_twice:
      'Line {{line}}: table {{table}} of tour {{tour}} comes twice',
    seating_file_number_twice:
      'Line {{line}}: number {{number}} is seated twice in tour {{tour}}',
    seating_file_table_missing:
      'Tour {{tour}} has no table {{table}}: tables go 1, 2, 3, …',
    file_seating_missing: 'Tour {{tour}} has no tables from a file',
    file_seating_absent:
      'Tour {{tour}} from the file seats numbers who don’t play (withdrew or no such participant): {{numbers}}. Pick another method for this tour.',
    file_seating_unseated:
      'Tour {{tour}} from the file leaves out participants {{numbers}}',
    tour_already_seated:
      'Tour {{tour}} is already seated: its plan can no longer change',
    seating_file_tour:
      'The file has tour {{tour}}, the tournament only {{tours}} tours',
    invalid_seating: 'Unknown seating method',
    tables_still_playing: '{{playing}} tables are still playing',
    tour_finished: 'The tour is finished: its entries can no longer be undone',
    time_is_up: 'Time is up: the game is over',
    setting_frozen: 'This setting can no longer change',
    invalid_extra_minutes: 'The time to add is out of range',
  },
  auth: {
    tabs: 'Authentication',
    logIn: 'Login',
    signUp: 'Sign Up',
    signIn: 'Sign In',
    forgotPasswordLink: 'Forgot password?',
    email: 'Email',
    emailRequired: 'Email is required',
    emailTooLong: 'Email is too long',
    name: 'Name',
    namePlaceholder: 'John Mah',
    nameRequired: 'Name is required',
    nameTooLong: 'Name is too long',
    password: 'Password',
    passwordRequired: 'Password is required',
    passwordTooLong: 'Password is too long',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    checkEmailTitle: 'Check your email',
    // Neutral on purpose: after a sign-up with a registered email the mail
    // offers a password reset, not a verification link, and the page must not
    // tell the two cases apart.
    checkEmailSent: 'We sent an email. Open the link in it to continue.',
    checkEmailSentTo:
      'We sent an email to <email>{{email}}</email>. Open the link in it to continue.',
    resendVerification: 'Resend verification email',
    verificationResent: 'Verification email sent if the account is unverified',
    backToLogin: 'Back to login',
    goToLogin: 'Go to login',
    verifyingEmail: 'Verifying email...',
    emailVerified: 'Email verified. You can sign in now.',
    verificationLinkInvalid: 'This verification link is invalid or expired.',
    forgotPasswordTitle: 'Forgot password',
    sendResetLink: 'Send reset link',
    resetLinkSent: 'If that email exists, a reset link was sent',
    checkEmailForReset: 'Check your email for a reset link.',
    resetPasswordTitle: 'Reset password',
    resetLinkNoToken: 'This reset link is missing a token.',
    resetTokenMissing: 'Missing reset token',
    requestNewLink: 'Request a new link',
    updatePassword: 'Update password',
    passwordUpdated: 'Password updated. Please sign in.',
  },
  profile: {
    title: 'Profile',
    userId: 'User ID',
    namePlaceholder: 'Enter your name',
    updated: 'Profile updated successfully',
  },
  eventStatus: {
    preparation: 'Preparation',
    in_progress: 'In progress',
    finished: 'Finished',
  },
  timer: {
    left: 'Time left',
    up: 'Time is up',
    lastHand: 'Time is up: {{hand}} is the last hand',
  },
  tables: {
    summary: 'Finished: {{done}}/{{total}}',
    notSeated: 'Tables not seated yet',
    seat: 'Change who sits at table {{table}}',
    addTime: 'Add time to table {{table}}',
    ended: 'Finished',
  },
  tours: {
    endsAt: 'Time is up at {{time}}.',
    addTime: 'Add time',
    addTimeTitle: 'Add time to table {{table}}',
    minutes: 'Minutes',
    minutesRange: 'From {{min}} to {{max}} minutes',
    addMinutes: 'Add {{n}} min',
    timeAdded: '{{n}} minutes added to table {{table}}',
    extra: '+{{n}} min',
    start: 'Start tour {{n}}',
    playing_one: '{{count}} table is still playing.',
    playing_other: '{{count}} tables are still playing.',
    allEnded: 'All games have ended: the tour can be finished.',
    finish: 'Finish tour {{n}}',
    finishTitle: 'Finish the tour',
    finishPrompt:
      'The tour’s results enter the rating and become final: no entry of the tour can be undone after this.',
    abort: 'Abort tour',
    abortTitle: 'Abort the tour',
    abortPrompt:
      'All the tour’s games are aborted and don’t count; the tour is played again from its seating. This can’t be undone.',
    done: {
      publish: 'Tour {{n}} seating published',
      start: 'Tour {{n}} started',
      finish: 'Tour {{n}} finished',
      abort: 'Tour {{n}} aborted',
    },
    tableStatus: {
      created: 'not started',
      live: 'playing',
      ended: 'ended',
      aborted: 'aborted',
    },
    title: 'Tours',
    current: 'Tour {{n}}: {{status}}',
    status: {
      draft: 'seating generated, not published',
      published: 'seating published',
      live: 'in progress',
      finished: 'finished',
      aborted: 'aborted',
    },
    methodLabel: 'Seating method',
    method: {
      random: 'Random',
      swiss: 'Swiss',
      interval: 'Interval',
      fixed: 'From file',
    },
    methodHint: {
      random:
        'Random seating of {{players}} players with as few repeat meetings as possible, planned together with the random tours after it. Only the staff see it until it is published.',
      swiss:
        'Neighbours in the current standings play together (places 1–4, 5–8, …), moved apart only to avoid repeat meetings. Only the staff see it until it is published.',
      interval:
        'By the current standings with a step of the number of tables: table 1 gets places 1, 1+k, 1+2k, 1+3k. Only the staff see it until it is published.',
      fixed:
        'Tour {{n}} from the file (the tournament’s plan, below): its tables and winds as there. Only the staff see it until it is published.',
    },
    methodUsed: 'Seating: {{method}}',
    step: 'Step (places i, i+k, …)',
    stepPart: ', step {{step}}',
    avoidPart: ', avoiding repeats',
    avoidRepeats: 'Avoid repeat meetings',
    noRepeats: 'No repeat meetings',
    repeatsSummary_one:
      '{{count}} repeat meeting · a pair met up to {{maxMet}} times before · {{players}} players meet someone again',
    repeatsSummary_other:
      '{{count}} repeat meetings · a pair met up to {{maxMet}} times before · {{players}} players meet someone again',
    places: 'places {{from}}–{{to}}',
    metBefore: 'Met before: {{pairs}}',
    pair_one: '{{a}} – {{b}}',
    pair_other: '{{a}} – {{b}} (×{{count}})',
    generate: 'Generate tour {{n}} seating',
    generated: 'Tour {{n}} seating generated',
    draftHint:
      'Only the staff see this seating. Publish it to show the players their tables, or generate it again.',
    regenerate: 'Generate again',
    publish: 'Publish to the players',
    needsDraw: 'Draw the participant numbers first (below).',
    missing_one:
      '{{count}} player is missing for whole tables: add a player or a substitute.',
    missing_other:
      '{{count}} players are missing for whole tables: add players or substitutes.',
    substitutesLabel: 'Substitutes for this tour',
    pickSubstitutes_one:
      'Pick {{count}} more substitute to complete the tables.',
    pickSubstitutes_other:
      'Pick {{count}} more substitutes to complete the tables.',
    substitutesHint:
      'The substitutes complete the tables; their seats count for nobody.',
    cancel: 'Cancel seating',
    cancelTitle: 'Cancel the seating',
    cancelPrompt:
      'The tour’s tables are deleted and can be seated again. Continue?',
    cancelled: 'Seating cancelled',
    tables: 'Tables',
    table: 'Table {{n}}',
    showByTables: 'Show by table',
    hideByTables: 'Hide by table',
    byTables: 'Repeat meetings by table',
  },
  tourPlan: {
    title: 'Tournament plan',
    hint: 'How each tour is to be seated: generating a tour’s seating starts from it. Random tours are planned together, so that all of them have as few repeat meetings as possible.',
    tour: 'Tour {{n}}',
    seated: 'seated',
    edit: 'Change',
    editTour: 'Change tour {{n}}',
    editTitle: 'Tour {{n}} seating',
    saved: 'Tour {{n}} plan saved',
    fileTitle: 'Seating from a file',
    fileSummary_one:
      'Tour {{tours}} · {{tables}} tables · {{players}} participant numbers',
    fileSummary_other:
      'Tours {{tours}} · up to {{tables}} tables · {{players}} participant numbers',
    fileRepeats_one:
      '{{count}} repeat meeting · a pair meets up to {{maxMet}} times',
    fileRepeats_other:
      '{{count}} repeat meetings · a pair meets up to {{maxMet}} times',
    fileHint:
      'Your own seating: a CSV file, one row per table — tour, table, east, south, west, north, as participant numbers. Comma or semicolon; a header row is fine. Its tours are planned “From file”.',
    import: 'Import a file',
    reimport: 'Import another file',
    imported: 'Seating imported',
    tooLarge: 'The file is too large for a seating',
    delete: 'Delete the file’s seating',
    deleted: 'The file’s seating deleted',
    deleteTitle: 'Delete the file’s seating',
    deletePrompt:
      'The tables from the file are deleted; the tours planned “From file” become random. Tours already seated stay as they are.',
  },
  tournamentDesk: {
    menu: 'Tournament',
    title: 'Tournament — {{name}}',
    sections: {
      seating: 'Seating and tours',
      tables: 'Tables',
      participants: 'Participants and draw',
    },
    participants: 'Participants [{{n}}]',
    participantsList: 'Participants',
    noPlayers: 'No players yet. Add them in Manage → Members.',
    drawnHint: 'The numbers are drawn. A change of players needs a new draw.',
    closedHint: 'The draw can’t be redone once the first tour has started.',
    notDrawnHint:
      'The participant numbers aren’t drawn for the current players yet. The draw is needed before the first tour’s seating.',
    draw: 'Draw numbers',
    redraw: 'Draw again',
    drawn: 'Numbers drawn',
    redrawTitle: 'Draw again',
    redrawPrompt: 'Everyone gets a new random number. Continue?',
    withdraw: 'Withdraw',
    withdrawTitle: 'Withdraw from the tournament',
    withdrawPrompt:
      '{{name}} withdraws: their games stay in the rating, and they won’t be seated any more. The player can no longer be returned to the main roster.',
    withdrawn: '{{name}} withdrew',
    withdrewMark: 'withdrew',
  },
  tournament: {
    timeUpFrozen: 'Can’t change after the first tour has started.',
    title: 'Tournament',
    hint: 'Tours and their length, and what happens when a tour’s time is up.',
    tours: 'Tours',
    tourMinutes: 'Tour length, minutes',
    tourMinutesRange: 'From {{min}} to {{max}} minutes',
    tiesLabel: 'Players equal in TP and GP',
    ties: {
      share: 'Share the place',
      h2h_first: 'Head to head, then first places',
      first_h2h: 'First places, then head to head',
      h2h: 'Head to head',
      first: 'First places',
      number: 'Draw number only',
    },
    tiesHint:
      'Head to head: in their games together, who scored more GP more often. First places: games won. Still equal: the lower draw number goes first.',
    timeUpLabel: 'When the time is up',
    timeUp: {
      finish_hand: 'The hand in progress is played to the end',
      extra_hands: 'The hand in progress and a few more',
      stop_now: 'The game ends at once; the hand in progress doesn’t count',
    },
    timeUpShort: {
      finish_hand: 'the hand in progress is finished when time is up',
      extra_hands_one:
        'the hand in progress and {{count}} more when time is up',
      extra_hands_other:
        'the hand in progress and {{count}} more when time is up',
      stop_now: 'the game ends when time is up',
    },
    extraHands: 'More hands after the one in progress',
    summary_one: '{{count}} tour of {{minutes}} minutes',
    summary_other: '{{count}} tours of {{minutes}} minutes',
    saved: 'Tournament settings saved',
  },
  roles: {
    owner: 'Owner',
    player: 'Player',
    referee: 'Referee',
    observer: 'Observer',
    substitute: 'Substitute',
  },
  eventType: {
    regular: 'Regular',
    tournament: 'Tournament',
  },
  whoSees: {
    private: 'Members only',
    public: 'Everyone',
    hint: {
      private:
        'Only the event’s members see it: the rating, the games, the members. Others don’t see it at all.',
      public:
        'Everyone sees the event, signed in or not: the rating, the games, the members. Emails are never shown; managing stays with you.',
    },
  },

  events: {
    title: 'Events',
    event: 'Event',
    newEvent: 'New event',
    noEvents: 'No events available.',
    selectEvent: 'Select event',
    selectFirst: 'Select an event first',
    noAccessTo: 'No access to {{name}}',
    noAccessToSelected: 'No access to the selected event any more',
    loadingEvent: 'Loading event...',
    loadingEvents: 'Loading events...',
    loadFailed: 'Failed to load events.',
    notParticipating: 'You are not participating in any events.',
    finished: 'Finished',
    createTitle: 'Create event',
    create: 'Create',
    created: 'Event created',
    rulesAfterCreate:
      "Game rules and other settings can be changed after creation in the event's Manage menu.",
    general: 'General',
    name: 'Name',
    description: 'Description',
    nameRequired: 'Name is required',
    nameTooLong: 'Name is too long (at most {{max}} characters)',
    descriptionTooLong: 'Description is too long (at most {{max}} characters)',
    finishedReadOnly: 'The event is finished: only its visibility can change.',
    type: 'Type',
    whoSees: 'Who sees the event',
    manage: 'Manage',
    manageWithRequests: 'Manage ({{n}} requests)',
    manageTitle: 'Manage — {{name}}',
    manageSections: 'Manage event sections',
    overview: 'Overview',
    saveChanges: 'Save changes',
    updated: 'Event updated',
    rating: 'Rating',
    ratingTitle: 'Rating — {{name}}',
    liveGames: 'Live games',
    liveGamesTitle: 'Live games — {{name}}',
    tourTablesHidden:
      'Tour {{n}} is being played: its tables are seen by the staff and by the players whose own game has ended.',
    noLiveGames: 'No live games',
    finishedGames: 'Finished games',
    finishedGamesTitle: 'Finished games — {{name}}',
    noFinishedGames: 'No finished games',
    finishEvent: 'Finish event',
    finishConfirmTitle: 'Confirm finish event',
    finishConfirmPrompt:
      'Are you sure you want to finish this event? This action cannot be undone.',
    finishConfirmPromptTournament:
      'Finish the tournament? This is only possible when no tour is published or live: finish or abort the tour first. This action cannot be undone.',
    finishedToast: 'Event finished',
    userNumber: 'User #{{id}}',
    players: 'Players',
    playersOfLimit: '{{n}} / {{limit}}',
    referees: 'Referees',
    observers: 'Observers',
    createdAt: 'Created',
    rules: 'Rules',
    finishedCount: 'Finished ({{n}})',
    search: 'Search events',
    clearSearch: 'Clear search',
    nothingFound: 'No events match “{{query}}”',
    myEventsCount: 'My ({{n}})',
    publicEventsCount: 'Public ({{n}})',
    noPublicEvents: 'No public events yet',
    moreNames: '{{n}} more',
    fewerNames: 'Show less',
  },
  rules: {
    title: 'Game rules',
    preset: 'Start from',
    presets: {
      standard: 'MCR standard',
      short: 'Short',
    },
    hands: 'Hands',
    minHand: 'Minimum hand',
    minHandRange: 'From {{min}} to {{max}}',
    editableHint:
      'The rules can change only until the first game: all games of the rating follow the same rules.',
    frozen: 'Can’t change once any game has been played.',
    finishedReadOnly: 'The event is finished: its rules can no longer change.',
    saved: 'Rules saved',
    handsCount_one: '{{count}} hand',
    handsCount_other: '{{count}} hands',
    minHandValue: 'minimum hand {{value}}',
  },
  eventSettings: {
    title: 'Settings',
    finishedReadOnly:
      'The event is finished: its settings can no longer change.',
    permissions: 'Permissions',
    hint: 'Can change at any time.',
    permissionsHintTournament:
      'Referees can always undo the last round and enter penalties, also from the game’s view.',
    permissionsHint:
      'Referees can always finish and abort games, undo the last round and enter penalties, also from the game’s view.',
    finishGame: 'Finish a game early',
    finish: {
      referees: 'Referees only',
      seated: 'Also players at the table',
    },
    abortGame: 'Abort a game',
    abort: {
      referees: 'Referees only',
      seated_before_first_round:
        'Also players at the table, before the first round',
      seated: 'Also players at the table, at any time',
    },
    undoRound: 'Undo the last round',
    undo: {
      referees: 'Referees only',
      seated: 'Also players at the table, while the game is live',
    },
    undoBySeated: 'players undo rounds',
    penalties: 'Enter penalties and false mahjong',
    penaltiesBy: {
      referees: 'Referees only',
      seated: 'Also players at the table',
    },
    penaltiesByReferees: 'only referees enter penalties',
    rating: 'Rating',
    ratingHint:
      'Players with fewer ended games are listed below the rating, without a place.',
    minRatingGames: 'Minimum games for a place',
    minRatingGamesRange: 'From {{min}} to {{max}}',
    minRatingGamesValue_one: 'a rating place after {{count}} game',
    minRatingGamesValue_other: 'a rating place after {{count}} games',
    saved: 'Settings saved',
    finishByReferees: 'only referees finish games',
    abortByReferees: 'only referees abort games',
    abortBySeated: 'players abort games at any time',
  },
  invite: {
    section: 'Invite link',
    offHint:
      'Whoever opens the link while signed in becomes a player of the event. The link is off.',
    onHint:
      'Whoever opens the link while signed in becomes a player of the event.',
    create: 'Create a link',
    created: 'Invite link created',
    qr: 'QR code of the invite link',
    copy: 'Copy',
    copied: 'Link copied',
    copyFailed: 'Couldn’t copy the link',
    share: 'Share',
    shareTitle: 'Join the event',
    replace: 'New link',
    replaceTitle: 'Replace the link',
    replacePrompt:
      'The current link and its QR code will stop working. Create a new one?',
    turnOff: 'Turn off',
    turnOffTitle: 'Turn off the link',
    turnOffPrompt:
      'The link and its QR code will stop working. Members stay as they are.',
    turnedOff: 'Invite link turned off',
    loadFailed: 'Couldn’t load the invite link.',
    title: 'You are invited to',
    join: 'Join as a player',
    joined: 'You joined the event',
    signInToJoin: 'Sign in to join',
    alreadyMember: 'You are already a member of this event.',
    openEvent: 'Open the event',
    invalid: 'This invite link doesn’t work',
    invalidHint:
      'It may have been turned off or replaced. Ask the organizer for a new one.',
  },
  joinRequests: {
    sectionWithCount: 'Requests to join [{{n}}]',
    accept: 'Accept requests',
    acceptHint:
      'A signed-in user can ask to join on the event’s page; you accept or decline each request.',
    privateHint:
      'Requests work only while the event is public: make it public in Overview.',
    limit: 'Limit players',
    limitLabel: 'Most players',
    limitHint:
      'With a limit, a full event takes no requests and the invite link takes no new players. You can still add players by hand.',
    save: 'Save',
    saved: 'Saved',
    pendingTitle: 'Pending requests',
    loadFailed: 'Couldn’t load the requests.',
    none: 'No requests',
    acceptOne: 'Accept',
    decline: 'Decline',
    declineTitle: 'Decline the request',
    declinePrompt:
      'Decline {{name}}’s request? They won’t be able to ask again, but you can still invite or add them.',
    accepted: '{{name}} is a player now',
    declinedToast: '{{name}}’s request declined',
    ask: 'Request to join',
    signInToAsk: 'Sign in to request to join',
    sent: 'Request sent',
    pending: 'Your request to join is waiting for the organizer.',
    withdraw: 'Withdraw the request',
    withdrawn: 'Request withdrawn',
    declined: 'Your request to join was declined.',
    full: 'The event has no places left.',
  },
  members: {
    title: 'Members',
    titleWithCount: 'Members [{{n}}]',
    addTitle: 'Add members',
    addHint:
      'A member can’t be both a player and a substitute.\nA substitute doesn’t play until a referee seats them at a table.',
    refereeOnlyHint: 'Only a referee can run the tournament.',
    user: 'User',
    roles: 'Roles',
    add: 'Add member',
    added: 'Member added',
    remove: 'Remove',
    removed: 'Member removed',
    removeConfirmTitle: 'Remove member',
    removeConfirmPrompt: 'Remove {{name}} from the event?',
    finishedReadOnly: 'The event is finished: members can no longer change.',
    none: 'No members yet',
    rolesOf: 'Roles: {{name}}',
    editRoles: 'Change roles of {{name}}',
    rolesHint: 'A member must have at least one role.',
    ownerRolesHint: 'The owner may drop any role and still manages the event.',
    rolesSaved: 'Roles saved',
    searchHint: 'A name (2+ letters) or a user ID',
  },
  rating: {
    name: 'Player',
    games: 'Games',
    tp: 'TP',
    gp: 'GP',
    noGames: 'No games played yet',
    belowMinimum_one: 'Fewer than {{count}} game',
    belowMinimum_other: 'Fewer than {{count}} games',
    notPlayedYet: 'No games yet',
  },
  seat: {
    title: 'Table {{table}}: substitute',
    seatLabel: 'Seat',
    seatOption: '{{wind}} {{number}} · {{name}}',
    sitsNow: 'Sitting there now: {{name}}.',
    who: 'Who sits there',
    back: '{{name}}, back at the table',
    busy: '{{name}} (at table {{table}})',
    noSubstitutes:
      'The tournament has no substitutes. Add them in Manage → Members with the role “substitute”.',
    outcome: 'What {{name}} gets for the tour',
    usual: 'The seat’s result',
    forfeit: '0 / 0',
    usualHint:
      'The seat’s result counts for the player, as if they had played.',
    forfeitHint:
      'The player gets 0 TP and 0 GP for the tour; the seat’s TP go to nobody, the opponents keep theirs.',
    latePenalty: 'Fine for being late',
    noPenalty: 'None',
    fromNextHand: 'From the next hand on. The seat’s score carries on.',
    seat: 'Seat',
    backButton: 'Seat back',
    seated: 'Table {{table}}: substitute seated',
    backDone: '{{name}} is back at the table',
    backNoFine: '{{name}} is back at the table, but the fine was not entered',
    for: 'for {{name}}',
    forfeitMark: '0 / 0',
  },
  screen: {
    open: 'Common screen',
    viewLabel: 'What the screen shows',
    view: {
      auto: 'Auto',
      seating: 'Seating',
      rating: 'Rating',
      timer: 'Timer',
    },
    fullScreen: 'Full screen',
    tour: 'Tour {{n}}',
    status: {
      draft: 'seating in preparation',
      published: 'find your table',
      live: 'in progress',
      finished: 'finished',
      aborted: 'aborted',
    },
    preparing: 'Tour {{n}}: the seating is being prepared',
    noTours: 'The tournament hasn’t started yet',
    timeUp: 'Time is up',
    seating: 'Seating',
    tableEnded: 'ended',
    nothingYet: 'The seating and the rating appear here once there are any.',
  },
  tourRating: {
    after: 'Standings after tour {{n}}',
    noTours: 'No tour is finished yet',
    inProgress: 'tour {{n}} in progress',
    viewLabel: 'Rating view',
    totals: 'Totals',
    byTour: 'By tour',
    tourLabel: 'Tour',
    tourColumn: 'Tour {{n}}',
    exportCsv: 'Download CSV',
    fileName: 'rating',
    csv: {
      place: 'Place',
      number: 'Number',
      name: 'Player',
      tourTP: 'Tour {{n}} TP',
      tourGP: 'Tour {{n}} GP',
      withdrew: 'Withdrew',
      yes: 'yes',
    },
  },
  games: {
    gameNumber: 'Game #{{id}}',
    gameWithPlayers: 'Game #{{id}}: {{players}}',
    round: 'Round {{round}}',
    ended: 'Game ended',
    noPlayers: 'No players',
    loadMore: 'Load more',
  },
  stats: {
    inEvent: 'Statistics in {{name}}',
    gamesTitle: 'Games',
    games: 'Games',
    places: 'Places',
    place: 'Place {{place}}',
    averagePlace: 'average {{place}}',
    avgTP: 'Average TP',
    avgGP: 'Average GP',
    bestGame: 'Best game',
    worstGame: 'Worst game',
    handsTitle: 'Hands',
    hands: 'Hands played',
    wins: 'Wins',
    selfDraws: 'Self-draw',
    dealInWins: 'Deal-in',
    penaltiesOnly: 'Point penalties',
    avgWin: 'Average winning hand',
    maxWin: 'Biggest winning hand',
    dealIns: 'Dealt in',
    draws: 'Draws',
    penalties: 'Penalties',
    falseMahjongs: 'False mahjongs',
    countShare: '{{n}} ({{share}}%)',
  },
  history: {
    result: 'TP: {{tp}}, GP: {{gp}}',
    loadFailed: 'Error loading results',
    noResult: 'No result data',
    sections: 'History sections',
    games: 'Games',
    stats: 'Statistics',
  },
  winds: {
    east: 'East',
    south: 'South',
    west: 'West',
    north: 'North',
  },
  draft: {
    clear: 'Clear',
    shuffle: 'Shuffle',
    play: 'Play',
    cannotStart: 'You cannot start a game in this event',
    pickYourself: 'You should also pick yourself to start the game',
  },
  // roundEntry texts sit in the narrow center of the table: non-breaking
  // hyphens (\u2011) and spaces (\u00a0) keep them on one line.
  roundEntry: {
    outcome: 'Outcome',
    draw: 'Draw',
    self: 'Self',
    dealIn: 'Deal\u2011in',
    penalty: 'Penalty',
    penaltyType: 'Penalty type',
    falseMahjong: 'False\u00a0mahjong',
    handValue: 'Hand value',
    fine: 'Fine',
    forceNextRound: 'Force next round',
    ok: 'OK',
    won: '{{name}} won',
    dealtIn: '{{name}} dealt in',
    fined: '{{name}} fined',
  },
  game: {
    tourTable: 'Tour {{tour}} · Table {{table}}',
    tourNotStarted:
      'The tour hasn’t started yet. Tap Refresh when the referee starts it.',
    enterPenalty: 'Enter a penalty, round {{round}}',
    enterRound: 'Enter result of round {{round}}',
    tableMenu: 'Table menu',
    logs: 'Logs',
    fans: 'Fans',
    rotateClockwise: 'Rotate clockwise',
    rotateCounterclockwise: 'Rotate counterclockwise',
    finish: 'Finish Game',
    finished: 'Game finished',
    finishConfirmTitle: 'Confirm finish game',
    finishConfirmPrompt:
      'Are you sure you want to finish this game? Game will be counted. This action will finalize the result.',
    abort: 'Abort Game',
    aborted: 'Game aborted',
    abortConfirmTitle: 'Confirm abort game',
    abortConfirmPrompt:
      'Are you sure you want to abort this game? Game will NOT be counted. This action cannot be undone.',
    undoLastRound: 'Undo last round',
    undo: 'Undo',
    undoConfirmPrompt:
      'Do you want to undo the last round? This cannot be undone.',
    lastRoundUndoneToast: 'Last round undone',
    cannotUndoFinal: 'Cannot undo the final round',
    checkLogAndRetry: 'Check the log and undo again if needed.',
    checkTableAndRetry: 'Check the refreshed table and enter again if needed.',
    penaltyAdded: 'Penalty added',
    roundAlreadyEntered: 'Round {{round}} has already been entered',
    lastRoundUndone: 'The last round has been undone',
    lastEntryUndone: 'The last entry has been undone',
    lastEntryAlreadyUndone: 'The last entry has already been undone',
    penaltyJustEntered: 'A penalty has just been entered',
    roundJustEntered: 'A round has just been entered',
    ended: 'The game has ended',
    wasAborted: 'The game was aborted',
    notFound: 'Error: game not found',
    notAvailable: 'Game not available',
    notLiveOrFinished: 'This game is not live or finished.',
    liveHiddenTitle: 'The game is in progress',
    liveHiddenText:
      'The tables of a live tour are hidden until your own game in it is finished.',
  },
  fans: {
    table: 'Fans list',
    no: 'No.',
    name: 'Fan name',
    description: 'Description',
    points: 'Pts.',
    image: 'Same, but cooler.jpg',
  },
  delta: {
    title: 'Position thresholds',
    close: 'Close position thresholds',
    showFor: 'Show position thresholds for {{name}}',
    playerNotFound: 'Player not found',
    backToTable: 'Back to table',
    backToDelta: 'Back to Delta',
    howToRead: 'How to read',
    self: 'Self',
    win: 'Win',
    dealIn: 'Deal in',
    place: 'Place {{place}}',
    tiedPlace: 'Tied place {{place}}',
    wind: 'Wind {{wind}}',
    scoreDifferenceValue: 'Score difference: {{gap}}',
    winOnDiscard: "Win on this player's discard",
    dealIntoWin: "Deal into this player's win",
    selfDrawThresholds: 'Self-draw thresholds',
    noHigherPlace: 'No higher place by self-draw',
    you: 'You',
    helpTitle: 'How to read Delta',
    closeHelp: 'Close help',
    helpIntro:
      'Example scores and representative thresholds. Numbers before the arrow are hand fan values; circles show the resulting place. An equals sign means a tie.',
    labelIdentity: 'Wind, name, score',
    scoreDifference: 'Score difference',
    selectedPlayer: 'Selected player',
    selfDraw: 'Self-draw',
    helpSelf: '<b>Self:</b> minimum fan to reach a higher place by self-draw.',
    helpWin:
      "<b>Win:</b> minimum fan to reach a place by winning on that opponent's discard.",
    helpDealIn:
      "<b>Deal in:</b> hand fan at which discarding into this opponent's win causes a drop in place.",
    helpDelta:
      "<b>Δ:</b> selected player's score minus the opponent's score. Positive means ahead.",
    helpPlaces:
      'Each attainable place appears once. A sole place is preferred over a tie, even when it requires a higher-value hand.',
  },
  guide: {
    title: 'MaCRa Guide',
    subtitle: 'How to play, watch and run events and tournaments in MaCRa.',
    back: 'All guide topics',
    contents: 'On this page',
    placeholder: 'Steps and screenshots will be added in the next updates.',
    related: 'See also',
    numberHint:
      'Numbers in violet circles on screenshots match the numbered steps of that section.',
    parts: {
      start: {
        title: 'Getting started',
        description:
          'Signing up, signing in, resetting your password and the settings on this device.',
      },
      players: {
        title: 'For players',
        description:
          'Finding an event, starting a game, entering rounds and reading the results.',
      },
      referees: {
        title: 'For referees',
        description:
          'Undoing, finishing and aborting games, and running a tournament.',
      },
      organizers: {
        title: 'For organizers',
        description:
          'Creating an event, its rules, permissions, members and tournament settings.',
      },
      tournaments: {
        title: 'Tournaments',
        description:
          'Participants, seating, tours, the timer, substitutes and the rating by tours.',
      },
    },
    start: {
      title: 'Getting started',
      intro: 'Create an account, sign in and adjust MaCRa to your phone.',
      sections: {
        account: 'Signing up and signing in',
        resetPassword: 'Resetting your password',
        profile: 'Profile',
        settings: 'Settings on your device',
        navigation: 'Finding your way around',
      },
      account: {
        intro: 'Open “Login” (or “Login to play” on the home page).',
        step1: 'Choose the “Login” or “Sign Up” tab.',
        step2:
          'Enter your email and password to sign in, or your email, name and password to create an account.',
        step3:
          'Tap “Sign In” or “Sign Up”. A new account gets a verification email: open the link in it and tap “Go to login”. An unverified email leads to the “Check your email” screen.',
        note: 'If the email doesn’t arrive, check the spam folder. Names don’t have to be unique; your “User ID” in “Profile” tells you apart from a namesake.',
      },
      resetPassword: {
        intro: 'Open “Forgot password?” on the “Login” tab.',
        step1:
          'Enter your email and tap “Send reset link”. If the address exists, a reset email arrives.',
        step2: 'Open the link, enter a new password and tap “Update password”.',
        step3: 'Sign in with the new password.',
        note: 'If the email doesn’t arrive, check the spam folder.',
      },
      profile: {
        intro: '“Profile” in the user menu shows your name and your “User ID”.',
        bullet1: 'Change your name and tap “Save”; the header updates at once.',
        bullet2:
          'Your “User ID” is the number other users can use to find you when adding you to an event or a table.',
        bullet3: 'Your email is never shown to other users.',
      },
      settings: {
        intro:
          '“Settings” in the user menu are stored on this device and work for visitors too.',
        bullet1: '“Language” changes all screens and the guide at once.',
        bullet2:
          '“Table Font Size” changes the size of some elements (names, scores) on the game table.',
        note: 'Both settings are kept on this device and stay when you sign in or out.',
      },
      navigation: {
        intro:
          'The header is on every page. The logo and “Events” open the home page and the events list; the avatar in the top right opens the user menu.',
        bullet1:
          'The menu differs for a visitor and a signed-in user. A visitor can log in and open “Settings” and “Guide”; a signed-in user also has “Profile”, the current event with “Switch event” and “Log out”.',
        bullet2:
          'A visitor can open public events, their results and games, but cannot play or manage events. A signed-in user can select an event, play in it and, with the right roles, manage it.',
        bullet3:
          '“Switch event” changes the selected event. It is the event used by the home page buttons, the table, the last game and played games; the event’s name in the middle of the home page links to its page.',
        bullet4:
          'At the bottom of the home page are the action buttons: “Current game” opens your live table, “New game” starts a new game, “Last game” opens your last result and “Played games” opens your history. A visitor sees “Login to play”, and without a selected event the page offers “Select event to play”.',
        bullet5:
          'In the middle of the home page are the selected event’s name and icon shortcuts to its “Rating”, “Live games” and “Finished games”. The ≡ button opens the side menu: on an event page it has “Manage”, “Tournament” (for referees), “Rating”, “Live games”, “Finished games” and “Finish event” (for the owner); on a game table it has “Logs”, “Fans”, “Undo last round”, “Finish Game” and “Abort Game”.',
      },
    },
    players: {
      title: 'For players',
      intro:
        'This part covers regular events: how to join one, play a game and read the results. Tournament games have their own parts.',
      sections: {
        events: 'Finding and choosing an event',
        join: 'Joining an event',
        newGame: 'Starting a new game',
        table: 'The table',
        enterRound: 'Entering a round',
        penalty: 'Penalties and false mahjong',
        undo: 'Undoing a round',
        finish: 'Finishing and aborting a game',
        results: 'Results, chart and log',
        watching: 'Watching games',
        rating: 'Rating, history and statistics',
        tournament: 'Playing in a tournament',
      },
      tableSample: {
        intro:
          'The current game opens at /now. The four seats face the center of the table; the player using this phone sits at the bottom.',
        alt: 'Game table on a phone with four numbered highlights: the round button, the Delta button, Refresh and the table menu',
        caption: 'The table on a phone. Numbers match the steps below.',
        step1:
          'Round button. Tap the big kanji in the center to enter a round.',
        step2:
          'Delta button (Δ). Opens the position thresholds for that player.',
        step3: '“Refresh”. Loads the latest scores from the other devices.',
        step4:
          'Menu (≡). Opens “Logs”, “Fans”, “Undo last round”, “Finish Game” and “Abort Game”.',
        note: 'Scores never change by themselves: tap “Refresh” when the other players have entered a round. The table text size is in “Settings”.',
      },
      enterRoundSample: {
        intro:
          'A round is entered from the center of the table. Nothing here needs the keyboard: pick the outcome and tap the seats.',
        alt: 'Round entry on a phone with four numbered highlights: outcome buttons, plus and minus marks at the seats, the hand value stepper and OK',
        caption: 'Entering a deal-in win. Numbers match the steps below.',
        step1:
          'Outcome. Pick “Draw”, “Self”, “Deal-in” or “Penalty”. Here “Deal-in” is picked.',
        step2:
          'Seat marks. Tap + next to the winner of the hand and − next to the player who dealt in.',
        step3:
          '“Hand value”. Use − / + or type the value; it cannot be lower than the game’s minimum hand.',
        step4: '“OK”. Adds the round and updates the scores. The entry closes.',
        note: 'If someone else entered a round first, MaCRa refuses this entry and reloads the table: check the scores and enter the round again if it is missing.',
        related: 'Penalties and false mahjong',
      },
      events: {
        intro: 'Tap “Events” in the header to open the events list.',
        step1:
          '“Search events” filters both tabs by part of the event name; finished events are collapsed under “Finished (N)”.',
        step2:
          'Use the “My (N)” and “Public (N)” tabs to switch between your events and public events. Visitors see public events only.',
        step3: 'Tap an event card to open its overview.',
        step4:
          'Signed-in users create a new event with the + button in the bottom-right corner.',
      },
      join: {
        intro:
          'There are two ways into an event: an invite link from the owner, or a request to join.',
        step1:
          '“Invite link”: open the link and tap “Join as a player”. Visitors tap “Sign in to join” first and come back to the link.',
        step2:
          'After joining, the event becomes your selected event and opens on its page. If you are already a member, the page says so.',
        step3:
          'To ask to join a public event, open the event page and tap “Request to join” (visitors: “Sign in to request to join”).',
        step4:
          'While the request is pending the page says so and offers “Withdraw the request”. The owner accepts or declines it; a declined user sees the answer and can’t ask again.',
      },
      newGame: {
        intro:
          'Open the home page with the event selected, then tap “New game”.',
        step1:
          'Fill the four seats — “East”, “South”, “West”, “North” — by typing part of a name or a “User ID”. You must include yourself among the four players.',
        step2: '“Clear” empties the seats; “Shuffle” mixes them.',
        step3:
          'Tap “Play” to start the game. If another player is still in a live game, the app explains that and keeps your seats.',
      },
      penalty: {
        intro:
          'Penalties and false mahjong are entered from the middle of the table: they are outcomes in the same round entry.',
        step1: 'Tap the round kanji and pick “Penalty” as the outcome.',
        step2: 'Under “Penalty type” keep “Penalty”, or pick “False mahjong”.',
        step3: 'Tap − next to the player who gets the penalty.',
        step4:
          'Choose the “Fine” for a normal penalty (5, 10, 20, 30, 40, 50 or 60) or 30 / 60 for false mahjong. Turn on “Force next round” if the penalty should end the round without a main outcome.',
        step5:
          'Tap “OK”. Without “Force next round” the penalty is added and the round continues; enter its outcome afterwards.',
        note: 'A penalty takes points only from the offender. If the event leaves penalties to referees, “Penalty” is shown disabled at the table; a referee enters them from the live game view.',
      },
      undo: {
        intro:
          'A wrong entry is fixed by undoing the last entry of the game, one at a time.',
        step1: 'Open the ≡ table menu and expand “Logs”.',
        step2:
          'Tap “Undo last round” and confirm with “Undo”. The scores return to the state before that entry.',
        step3:
          'The undone entry stays in the log crossed out and dimmed; tap it to see who undid it and when. “Hide undone entries” hides it for your view.',
        note: 'By default only referees can undo. The owner may allow seated players to undo while the game is live in “Manage” → “Settings” → “Permissions”. A referee can undo the final round of an ended game within an hour, unless a player has already started another game.',
      },
      finish: {
        intro:
          '“Finish Game” counts the game now; “Abort Game” cancels it without a result.',
        bullet1:
          'The game ends by itself after the last hand (16 hands by default, or as the event’s rules set) and the result opens.',
        bullet2:
          '“Finish Game” in the ≡ menu ends early: the current scores are counted and the result becomes final. The confirmation explains this.',
        bullet3:
          '“Abort Game” in the ≡ menu cancels the game: it is not counted and does not appear in the rating. This can’t be undone.',
        bullet4:
          'Referees can always finish and abort. By default seated players can finish and can abort before the first round; the event’s “Permissions” setting can change this. In a tournament there is no single-game “Finish Game” or “Abort Game”.',
      },
      results: {
        intro:
          'When a game ends, its result opens at /last or on the game’s own page.',
        bullet1:
          'The table shows the final GP (score) and TP (table points) of the four players.',
        bullet2:
          '“Show chart” draws the score by round; “Show logs” shows every entry with the scores and changes.',
        bullet3:
          'Tap a log row to see who entered it and when; “Hide undone entries” hides crossed-out rows.',
        bullet4:
          '“Play Again” on your own last game opens a new game with the same players in the same seats.',
        note: 'The same log is in the ≡ table menu while the game is live and in the live game view.',
      },
      watching: {
        intro: 'Open “Live games” or “Finished games” from the event’s ≡ menu.',
        bullet1:
          'Each row shows the round progress and the four players with their scores. Finished games load more with “Load more”.',
        bullet2:
          'Tap a game to open it: a live game shows the table, an ended game shows the result.',
        bullet3:
          'On the live table use ↻ and ↺ to rotate the table and “Refresh” to load the latest scores; scores never change by themselves.',
        bullet4:
          'The live view’s ≡ menu has the log, fans, undo, “Finish Game” and “Abort Game” as your rights allow.',
        note: 'Referees can enter a penalty from the live view: tap the round kanji; only “Penalty” and “False mahjong” are active there. During a live tour, its other tables are hidden.',
      },
      rating: {
        intro: 'Open “Rating” from the event’s ≡ menu to see the standings.',
        bullet1:
          'Columns are place, player, games, TP and GP. Tap a column header to sort by it.',
        bullet2:
          'Only ended games count; live and aborted games are left out. Players with fewer ended games than the minimum are listed below in grey without a place.',
        bullet3: 'Tap a player’s row to open their statistics in this event.',
        bullet4:
          'Open “Played games” on the home page to see your own games and statistics in the selected event: the “Games” tab lists your ended games, and the “Statistics” tab shows your games, places, TP and GP, hands, wins, deal-ins, draws and penalties. Tap “Places”, “Wins” or “Penalties” to expand them.',
      },
      tournament: {
        intro:
          'In a tournament you don’t create games: the referee’s seating opens your table as “Current game”.',
        bullet1:
          'When the referee publishes the seating, your table appears as “Current game” with the tour number and table. Until the referee starts the tour it says the tour hasn’t started yet; tap “Refresh” after the start.',
        bullet2:
          'Only the players seated at the table enter rounds. “Finish Game” and “Abort Game” are not available; the referee runs and ends the whole tour.',
        bullet3:
          'The tour timer counts down at the center of the table. When time is up, follow the last hand it shows; with “the game ends at once” the game ends on your next “Refresh”.',
        bullet4:
          'Substitutes replace players at a seat; if a substitute sits at your seat or you withdrew, the home page explains it. Played games stay in the rating.',
        related: 'Tournaments',
      },
    },
    referees: {
      title: 'For referees',
      intro:
        'Referees undo, finish and abort games and run the tournament desk. The owner acts as a referee only with the referee role.',
      sections: {
        gameActions: 'Undo, finish and abort in a game',
        penalties: 'Entering penalties from the live view',
        log: 'The round log',
        desk: 'The tournament desk',
        tours: 'Starting and finishing tours',
        timer: 'The timer and adding time',
        substitutes: 'Substitutes',
        screen: 'The common screen',
        visibility: 'Who sees the tables',
      },
      gameActions: {
        intro:
          'A referee manages a game from its table or live view through the ≡ table menu.',
        bullet1:
          '“Logs” → “Undo last round” removes the last entry of the game; confirm the dialog. Repeat to undo more, one entry at a time.',
        bullet2:
          '“Finish Game” ends the game early and counts the current scores; “Abort Game” cancels it and it is not counted. Both ask for confirmation.',
        bullet3:
          'From the event’s live game view the same menu manages any live game of the event, also one you play in.',
        bullet4:
          'Referees can always finish, abort, undo and enter penalties. The event’s “Permissions” setting only decides whether seated players may do the same from their table.',
        note: 'In a tournament a single game can’t be finished or aborted: the referee finishes or aborts the whole tour on the desk. The final round of an ended game can be undone by a referee within an hour.',
      },
      penalties: {
        intro:
          'A referee can enter a penalty in any live game of the event from its view, also one they play in.',
        step1:
          'Open the live game and tap the round kanji in the center of the table.',
        step2:
          'Only “Penalty” and “False mahjong” are active; the other outcomes are shown disabled.',
        step3:
          'Tap − next to the penalized player, pick “Penalty” or “False mahjong” and its amount (5–60, or 30 / 60 for false mahjong). Turn on “Force next round” if needed.',
        step4:
          'Tap “OK”. The penalty is added to the log and takes points only from that player.',
        note: 'A seated referee enters penalties at the table through the usual round entry; the event’s “Permissions” setting decides whether other seated players can too.',
      },
      log: {
        intro:
          'The round log is in the ≡ menu under “Logs” on the table, in the live view and on the result page.',
        bullet1:
          'Every row is a round or penalty with the scores and changes after it.',
        bullet2:
          'Tap a row to see who entered it and when. An undone entry is struck through and shows who undid it and when.',
        bullet3:
          '“Hide undone entries” hides crossed-out rows for your view only.',
        bullet4:
          'The log in the table menu matches the table you see; refresh the table to load newer entries before undoing.',
      },
      desk: {
        intro:
          'The tournament desk opens from the event’s ≡ menu → “Tournament” and is available to referees.',
        bullet1:
          '“Common screen” opens the hall screen; “Download CSV” is on the rating page.',
        bullet2:
          '“Seating and tours”: the current tour, generating, publishing, starting, finishing or aborting it, and the tournament plan.',
        bullet3:
          '“Tables”: the tables of the current or last tour, with buttons to add time and to change who sits at a seat.',
        bullet4:
          '“Participants and draw”: participant numbers, “Draw numbers” / “Draw again”, withdrawals, and the list of substitutes.',
        note: 'The owner sees “Tournament” only with the referee role; add it in “Manage” → “Members”.',
      },
      tours: {
        intro:
          'Each tour goes from a seating draft to a finished tour on the desk.',
        step1:
          'Tap “Draw numbers” in “Participants and draw” before seating the first tour.',
        step2:
          'Generate the next seating with “Generate tour N seating” in “Seating and tours”. It is a draft visible to staff only; you can generate it again or cancel it.',
        step3:
          'Tap “Publish to the players”: players see their table and opponents as “Current game”. Rounds can still not be entered.',
        step4:
          '“Start tour N”: the timer starts and all tables go live. Only enter rounds at the tables.',
        step5:
          '“Finish tour N” once every table has ended: its results enter the rating and become final. “Abort tour” cancels all its games and the tour is played again; aborting the first tour returns the tournament to preparation.',
        note: 'The next tour can be published only after the current tour is finished.',
      },
      timer: {
        intro:
          'Every tour has one timer from “Start tour”. It shows on the table, in the live view, on the desk and on the common screen.',
        bullet1:
          '“When the time is up” is set in “Manage” → “Settings” → “Tournament”: finish the hand in progress (default), play it and a few more hands, or end the game at once without the hand.',
        bullet2:
          'At the signal the table shows the last hand to play. With the game ends at once no more entries are taken; the next “Refresh” or refused entry ends the game and opens its result.',
        bullet3:
          'To add time to one table, use the time button on the desk → “Tables” and enter 1 to 60 minutes. Time is added to that table only.',
        bullet4:
          'A running tour keeps the tour length it started with; changing the length applies to the next tours.',
      },
      substitutes: {
        intro:
          'A referee changes who sits at a seat of a published or live tour from the desk → “Tables”.',
        step1:
          'Tap the substitute button on a table to open Change who sits at table N.',
        step2:
          'Pick the seat and Who sits there: a substitute who sits at no other table, or the seat’s player back.',
        step3:
          'For a substitute choose what the seat’s player gets for the tour: The seat’s result or 0 / 0.',
        step4:
          'For a player back at a live table, choose a “Fine” for being late (None, 10 or 20); it is written as a penalty to that game’s log.',
        note: 'The seat’s score carries on from the next hand. A substitute doesn’t enter the rating. Add substitutes in “Manage” → “Members” with the “Substitute” role.',
      },
      screen: {
        intro:
          'The common screen is a full-window page for the hall, opened from the desk with “Common screen”.',
        bullet1:
          'The top line shows the event name, tour and state. “Auto” alternates seating and rating every 20 seconds.',
        bullet2:
          'The view picker fixes “Seating”, “Rating” or “Timer”. The timer tab shows the tour countdown in large type.',
        bullet3:
          '“Full screen” hides the app’s header. The page refreshes by itself and fits the window without scrolling.',
        bullet4:
          'A drafted seating is never shown: the screen says the seating is being prepared.',
      },
      visibility: {
        intro:
          'A tournament always applies fair play to live tables, on top of the event’s visibility setting.',
        bullet1:
          'During a live tour, its tables are seen only by staff (referee, observer, owner), the table itself, and players of that tour who have finished their own game.',
        bullet2:
          'A drafted seating is seen only by staff. A published seating is seen by everyone who can open the event.',
        bullet3:
          'Ended tables of the tour are visible as any game. A public event is visible to everyone, a private event to its members only.',
      },
    },
    organizers: {
      title: 'For organizers',
      intro:
        'Organizers create events, set their rules and permissions, manage members and finish the event.',
      sections: {
        createEvent: 'Creating an event',
        eventSettings: 'Event settings',
        rules: 'Game rules',
        permissions: 'Permissions',
        members: 'Members and roles',
        invite: 'Invite link and join requests',
        finishEvent: 'Finishing an event',
        tournamentSettings: 'Tournament settings',
        seating: 'Seating plans',
        lifecycle: 'Tournament lifecycle',
      },
      createEvent: {
        intro:
          'Open “Events” and tap the + button in the bottom-right corner (visitors sign in first).',
        step1:
          'Enter “Name” (required), “Description” (optional) and choose the “Type”: “Regular” or “Tournament”.',
        step2:
          'Choose “Who sees the event”: “Members only” (default) or “Everyone”.',
        step3: 'Tap “Create”. The event opens on its overview page.',
        note: '“Game rules” and other settings are set after creation in the event’s “Manage” menu. A new tournament starts with 5 tours of 120 minutes and the hand in progress finished when time is up; its owner gets no roles by default.',
      },
      eventSettings: {
        intro:
          'Open the event’s ≡ menu → “Manage”. The owner sees the “Overview”, “Settings” and “Members” tabs (other managers see the tabs their rights allow).',
        bullet1:
          '“Overview”: change “Name”, “Description” and “Who sees the event”; tap “Save changes”. “Members only” hides the event from everyone except members; “Everyone” lets even visitors see the rating, games and members.',
        bullet2:
          '“Settings”: “Game rules”, “Permissions” and “Rating” blocks; a tournament also has a “Tournament” block.',
        bullet3:
          '“Members”: invite link, requests to join, adding members and their roles.',
        bullet4:
          'A finished event is read-only except for visibility: rules, permissions and members can’t change.',
      },
      rules: {
        intro: 'Open “Manage” → “Settings” → “Game rules”.',
        bullet1:
          'Start from a preset — “MCR standard” (16 hands, minimum hand 8) or “Short” (8 hands, minimum hand 8) — or change “Hands” and “Minimum hand” with the steppers.',
        bullet2:
          'Rules affect the score and can change only until the first game is played. After that they freeze so all games of the rating follow the same rules.',
        bullet3:
          'Each game keeps the rules it started with. “False mahjong” is always 30 or 60 points, not a setting.',
        note: 'Tap “Save” to apply new rules.',
      },
      permissions: {
        intro:
          '“Manage” → “Settings” → “Permissions” decides what seated players may do; referees can always finish, abort, undo and enter penalties.',
        bullet1:
          '“Finish a game early”: “Referees only”, or “Also players at the table”.',
        bullet2:
          '“Abort a game”: “Referees only”, “Also players at the table, before the first round”, or “Also players at the table, at any time”.',
        bullet3:
          '“Undo the last round”: “Referees only”, or “Also players at the table, while the game is live”.',
        bullet4:
          '“Enter penalties and false mahjong”: “Referees only”, or “Also players at the table”.',
        note: '“Permissions” can change at any time until the event is finished. In a tournament the single-game finish and abort options do not apply.',
      },
      members: {
        intro:
          '“Manage” → “Members” lists everyone in the event and their roles.',
        bullet1:
          'Tap a member to change their roles. A member keeps at least one role; to remove all roles, remove the member.',
        bullet2:
          '“Add members”: search by name (2+ letters) or “User ID”, pick roles and tap “Add member”.',
        bullet3:
          'Remove a member: tap “Remove” and confirm. The owner can’t be removed, and a member in a live game can’t be removed.',
        bullet4:
          'Roles: “Player”, “Referee”, “Observer”; in a tournament also “Substitute” (never with “Player”). Referees manage games and the tournament desk; observers see everything including live tables. The owner manages the event even without roles; acting as a referee needs the “Referee” role.',
      },
      invite: {
        intro:
          '“Manage” → “Members” contains “Invite link” and “Requests to join”.',
        step1:
          '“Invite link”: tap “Create a link”, then share it with “Copy” or “Share”, or show its QR code. Whoever opens it while signed in joins as a player.',
        step2:
          'Replace the link with “New link” (the old link and QR stop working) or “Turn off”. A finished event takes no new players by link.',
        step3:
          '“Requests to join”: turn on “Accept requests” and “Save”. It works while the event is public: a signed-in non-member sees “Request to join” on the event page.',
        step4:
          'Answer pending requests under “Requests to join” with “Accept” or “Decline”. The owner sees the number of pending requests next to “Manage” in the event menu.',
        step5:
          '“Limit players” turns on a maximum; a full event takes no requests or invite joins, but the owner can still add players by hand.',
      },
      finishEvent: {
        intro:
          'The owner finishes an event from the event’s ≡ menu with “Finish event”.',
        step1:
          'Open the event page, tap ≡ and tap “Finish event”; confirm the dialog.',
        step2:
          'An event can be finished only when no game is live. Finishing is final: no new games, members or rating changes; only visibility can still change.',
        step3:
          'In a tournament the tournament can be finished only between tours: finish or abort the current tour first.',
      },
      tournamentSettings: {
        intro:
          'For a tournament, “Manage” → “Settings” shows a “Tournament” block, plus the “Rating” block with the tie rule.',
        bullet1:
          '“Tournament”: number of tours, tour length in minutes, and “When the time is up” — finish the hand in progress, play it plus extra hands, or end the game at once.',
        bullet2:
          '“Rating”: “Players equal in TP and GP” can “Share the place” (default) or be ordered by tie-break criteria (head to head, first places) and then the lower draw number; “Download CSV” is on the rating page.',
        bullet3:
          'Settings freeze as the tournament goes: game rules until the first game; “When the time is up” until the first tour starts (aborting the first tour unfreezes it); number of tours until the last tour starts; tour length until that tour starts; a tour’s method until its seating is published.',
        bullet4:
          '“Permissions”, penalties, undo and the tie rule can change at any time until the tournament is finished.',
      },
      seating: {
        intro:
          'The tournament plan sets how each tour will be seated; a referee can still pick another method when generating the next tour.',
        bullet1:
          'Method: “Random” (with as few repeat meetings as possible), “Swiss” (neighbours in the current standings play together), “Interval” (by standings with step k), or “From file” (tables imported from a file).',
        bullet2:
          'Swiss has “Avoid repeat meetings” on by default; Interval has it off by default. An interval step defaults to the number of tables.',
        bullet3:
          'File format: one row per table — tour,table,east,south,west,north — with participant numbers, separated by commas or semicolons; a header row is allowed. Import it on the desk and pick “From file” for its tours.',
        bullet4:
          'Plan edits are possible until that tour’s seating is published. Missing players can be completed with substitutes when generating the tour.',
      },
      lifecycle: {
        intro:
          'A tournament has three states: “Preparation”, “In progress” and “Finished”.',
        step1:
          '“Preparation”: add participants, draw numbers and prepare the seating. The first tour start closes the participants and moves the tournament to “In progress”.',
        step2:
          '“In progress”: tours are seated, published, started and finished on the desk.',
        step3:
          'Aborting the first tour before any tour has finished returns the tournament to “Preparation”: participants, draw and frozen settings open again.',
        step4:
          'The owner finishes the tournament between tours, when no tour is published or live. “Finished” is final: only visibility can change.',
      },
    },
    tournaments: {
      title: 'Tournaments',
      intro:
        'A tournament is played in tours with a seating, a timer and a rating by tours. Players, referees and organizers each have their own actions.',
      sections: {
        format: 'Format and roles',
        participants: 'Participants and the draw',
        seating: 'Seating and tour plans',
        tourFlow: 'A tour step by step',
        timer: 'Timer and time-up rule',
        playing: 'Playing a tour game',
        substitutes: 'Substitutes',
        rating: 'Rating by tours',
        screen: 'The common screen',
        lifecycle: 'Pausing, finishing and aborting',
      },
      format: {
        intro:
          'A tournament is a series of tours. Every tour is one game at every table, with its own seating and a rating by tours.',
        bullet1:
          'The organizer sets the number of tours and their length; a tour’s timer may end its games early according to the time-up setting.',
        bullet2:
          'Players register with accounts and play only at the tables made by the referee’s seating.',
        bullet3:
          'States: “Preparation” before the first tour, “In progress” while tours are played, “Finished” when the owner closes the tournament.',
        bullet4: 'There are no teams, cuts or stages in this version.',
      },
      participants: {
        intro:
          'Everyone plays from their own account: join by invite link, the owner adds you, or you send a request to join.',
        bullet1:
          'Before the first tour, a referee draws participant numbers with “Draw numbers” on the desk; the numbers are random and are needed for the seating.',
        bullet2:
          'A change of players needs a new draw (“Draw again” asks for confirmation). Once the first tour starts, the list of players is closed.',
        bullet3:
          'After the start a referee can mark a player as withdrew; their past games stay in the rating and they are not seated any more. Players can’t leave a tournament themselves.',
        bullet4:
          'Late players are handled with substitutes and a fine for being late; the app doesn’t track lateness.',
      },
      seating: {
        intro:
          'Each tour is seated by one of four methods chosen for it: “Random”, “Swiss”, “Interval” or “From file”.',
        bullet1:
          'A draft seating is visible to staff only. Publishing it shows every player their table and opponents; rounds start only when the referee starts the tour.',
        bullet2:
          'The tournament plan sets methods for future tours; the referee can still change the method when generating the next tour. Swiss and Interval can avoid repeat meetings.',
        bullet3:
          'A seating file lists tables by participant number: tour,table,east,south,west,north; the imported tours keep those tables and winds.',
        bullet4:
          'When players are missing for whole tables, substitutes complete the seating; the desk shows how many players are missing.',
      },
      tourFlow: {
        step1:
          'The referee draws numbers and generates the next seating as a draft. The draft can be generated again or cancelled.',
        step2:
          'Tap “Publish to the players”: each player sees their table as “Current game”; the tour hasn’t started yet.',
        step3:
          '“Start tour N”: the timer starts and all tables’ games go live. Play proceeds at the tables; the referee can add time, enter penalties, undo or seat substitutes.',
        step4:
          '“Finish tour N” when all tables have ended: the tour’s results enter the rating and its entries become final. The next tour can then be seated.',
        step5:
          '“Abort tour” cancels all games of the tour and it is played again; aborting the first tour returns the tournament to “Preparation”.',
        note: 'The next tour can be published only after the current one is finished.',
      },
      timer: {
        intro:
          'A tour’s timer starts with “Start tour” and counts from the server’s time on the table, live view, desk and common screen.',
        bullet1:
          'The setting “When the time is up” decides what happens at zero: finish the hand in progress (default), play it and a few more hands, or end the game at once without the hand.',
        bullet2:
          'At the signal the table shows the last hand to play. If the game ends at once, no more entries are accepted and the next “Refresh” ends the game.',
        bullet3:
          'A referee can add 1 to 60 minutes to one table from the desk → “Tables”. The running tour keeps the length it started with.',
      },
      playing: {
        intro:
          'In a tournament the referee’s seating creates your game; you don’t start games yourself.',
        bullet1:
          'Your table appears as “Current game” after the seating is published. When the referee starts the tour, tap “Refresh” and enter rounds as usual.',
        bullet2:
          'Only the players at the table enter rounds; penalties are entered by the referee or by players if the event allows. “Finish Game” and “Abort Game” are not available.',
        bullet3:
          'When the time is up, follow the last hand shown by the timer; with the game ends at once the game ends and its result opens.',
        bullet4:
          'During a live tour, its other tables are hidden from players who haven’t finished their own game. Your played games stay in the rating.',
      },
      substitutes: {
        intro:
          'A substitute takes a seat from the next hand on; a referee changes who sits at a seat from the desk → “Tables”.',
        step1:
          'The referee opens the substitute button on a table and picks the seat and who sits there: a substitute or the seat’s player back.',
        step2:
          'For a substitute the referee chooses what the seat’s player gets for the tour: the seat’s result or 0 / 0.',
        step3:
          'A player returning late can get a fine for being late (10 or 20 points) in that game’s log.',
        step4:
          'The seat’s score carries on. Substitutes don’t enter the rating; opponents get their usual places and TP.',
        note: 'Add substitutes in “Manage” → “Members” with the “Substitute” role; they must be free at no other table.',
      },
      rating: {
        intro:
          'Open “Rating” from the tournament’s ≡ menu. It has “Totals” and “By tour” views.',
        bullet1:
          '“Totals” shows the standings after the last finished tour: place, name, TP and GP. “By tour” lets you pick a finished tour and shows that tour’s standings.',
        bullet2:
          'Only finished tours count; aborted tours don’t. Players without a place (not played yet, withdrew, or didn’t play that tour) are shown last in grey.',
        bullet3:
          'Equal in TP and GP: the tournament setting chooses whether they share the place (default) or a tie-break orders them — head to head, first places, then the lower draw number.',
        bullet4:
          'Tap a row to open the player’s statistics in the tournament. “Download CSV” exports all tours, totals and withdrawals for spreadsheets.',
      },
      screen: {
        intro:
          'The common screen shows the tournament for the hall (projector or TV). Staff open it from the desk with “Common screen”.',
        bullet1:
          'The top line shows the event name, current tour and its state.',
        bullet2:
          '“Auto” alternates the seating and the rating every 20 seconds; the view picker fixes “Seating”, “Rating” or “Timer”.',
        bullet3:
          '“Full screen” hides the app’s header. The page refreshes by itself every 30 seconds and fits the window without scrolling.',
        bullet4:
          'No live scores are shown; a drafted seating appears as being prepared.',
      },
      lifecycle: {
        intro:
          'A tournament moves between three states: “Preparation”, “In progress” and “Finished”.',
        step1:
          '“Preparation”: participants, draw and seating are open; starting the first tour closes the participants and changes the state to “In progress”.',
        step2:
          'Aborting the first tour before any tour is finished returns to “Preparation”: participants, draw and settings open again.',
        step3:
          '“In progress”: tours are generated, published, started, finished or aborted. Only finished tours count in the rating.',
        step4:
          'The owner finishes the tournament between tours with “Finish event”. A published or live tour blocks finishing; a drafted seating is dropped. After finishing only visibility can change.',
      },
    },
    images: {
      login: {
        alt: 'Login screen with the Login and Sign Up tabs and email and password fields',
        caption:
          'Sign in or create an account on the same page. Numbers match the steps above.',
      },
      events: {
        alt: 'Events list on a phone with search, My and Public tabs, event cards and the plus button',
        caption:
          'Events: switch tabs, search and open an event; + creates a new one. Numbers match the steps above.',
      },
      join: {
        alt: 'Invite page on a phone showing the event name and the Join as a player button',
        caption: 'An invite link shows the event and joins you as a player.',
      },
      'new-game': {
        alt: 'New game form on a phone with four seat pickers East, South, West and North and Clear, Shuffle and Play buttons',
        caption:
          'Fill the four seats and tap “Play”. Numbers match the steps above.',
      },
      penalty: {
        alt: 'Round entry on a phone with Penalty selected, a minus mark at a seat, the fine stepper and Force next round',
        caption: 'Entering a penalty. Numbers match the steps above.',
      },
      menu: {
        alt: 'Game menu on a phone with Logs and Fans sections and Finish Game and Abort Game buttons',
        caption: 'The ≡ game menu: log, fans, Finish Game and Abort Game.',
      },
      result: {
        alt: 'Game result page on a phone with the final table and the Show chart, Show logs and Play Again buttons',
        caption: 'The result page: final scores, chart and log.',
      },
      rating: {
        alt: 'Event rating table on a phone with place, player, games, TP and GP columns',
        caption: 'The event rating; tap a row to see the player’s statistics.',
      },
      manage: {
        alt: 'Manage event page on a phone with Overview, Settings and Members tabs and the Game rules, Permissions and Rating blocks',
        caption: 'Manage the event: Overview, Settings and Members.',
      },
      members: {
        alt: 'Manage event Members tab with Invite link, Requests to join, Add members and Members sections',
        caption: 'Invite players, answer requests and manage roles.',
      },
      'tournament-desk': {
        alt: 'Tournament desk on a phone with Common screen and Seating and tours, Tables, Participants and draw sections',
        caption: 'The tournament desk for referees.',
      },
      'tournament-table': {
        alt: 'Tournament game table on a phone with the tour timer above the round button and the Refresh button',
        caption:
          'A tournament table: the timer, the round button and Refresh are highlighted.',
      },
    },
  },
  logs: {
    legend: 'Legend',
    noData: 'No data available',
    entryDetails: 'Who entered it',
    enteredBy: 'Entered by {{name}} at {{time}}',
    enteredAt: 'Entered at {{time}}',
    undoneBy: 'Undone by {{name}} at {{time}}',
    hideUndone: 'Hide undone entries',
    undoneAt: 'Undone at {{time}}',
  },
  result: {
    table: 'Game results table',
    noGamesYet: 'No finished games yet',
    name: 'NAME',
    showChart: 'Show chart',
    hideChart: 'Hide chart',
    showLogs: 'Show logs',
    hideLogs: 'Hide logs',
    playAgain: 'Play Again',
  },
  chart: {
    title: 'Score by round',
    final: 'Final',
    start: 'Start',
    round: 'Round {{round}}',
    afterRound: 'After round {{round}}',
    penalty: 'Round {{round}}, penalty{{nth}}',
    falseMahjong: 'Round {{round}}, false mahjong{{nth}}',
    nth: ' {{n}} of {{total}}',
  },
};

export default en;

import type { Messages } from '../types';

// ru holds the Russian texts. Messages makes the build fail on a missing or
// misspelled key; Russian plurals add the `_few` and `_many` forms.
const ru: Messages = {
  header: {
    events: 'События',
    logIn: 'Войти',
    userMenu: 'Меню пользователя',
    profile: 'Профиль',
    settings: 'Настройки',
    guide: 'Руководство',
    logOut: 'Выйти',
    noEventSelected: 'Событие не выбрано',
    selectEvent: 'Выбрать событие',
    switchEvent: 'Сменить событие',
  },
  noGame: {
    noneTitle: 'Сейчас у вас нет игры',
    noneText: 'Начните новую игру или посмотрите последнюю.',
    waitingTitle: 'Тур ещё не начался',
    waitingText: 'Ваш стол появится здесь, когда судья опубликует рассадку.',
    betweenToursTitle: 'Тур завершён',
    betweenToursText:
      'Ждите рассадку следующего тура — ваш стол появится здесь.',
    allToursTitle: 'Все туры сыграны',
    allToursText: 'Ждите, когда организатор завершит турнир.',
    gameOverTitle: 'Ваша игра в этом туре завершена',
    gameOverText: 'Ждите окончания тура.',
    replacedTitle: 'Ваше место занимает замена',
    replacedText: 'За вашим столом сейчас играет {{name}}.',
    withdrawnTitle: 'Вы снялись с турнира',
    withdrawnText: 'Сыгранные игры остались в рейтинге.',
    finishedTitle: 'Турнир завершён',
    finishedText: 'Итоги — в рейтинге.',
    openTable: 'Открыть стол',
  },
  landing: {
    rating: 'Рейтинг',
    liveGames: 'Идущие игры',
    finishedGames: 'Завершённые игры',
    loginToPlay: 'Войти, чтобы играть',
    selectEventToPlay: 'Выбрать событие для игры',
    loading: 'Загрузка...',
    currentGame: 'Текущая игра',
    newGame: 'Новая игра',
    lastGame: 'Последняя игра',
    playedGames: 'Сыгранные игры',
    eventFinished: 'Событие завершено',
    notAPlayer: 'Вы не игрок этого события',
  },
  settings: {
    title: 'Настройки',
    language: 'Язык',
    tableFontSize: 'Размер текста за столом',
    tableFontSizeOption: {
      S: 'S',
      M: 'M',
      L: 'L',
    },
  },
  common: {
    loading: 'Загрузка...',
    error: 'Ошибка',
    tryAgain: 'Повторить',
    forbidden: 'Нет доступа',
    noAccessToEvent: 'У вас нет доступа к этому событию.',
    noAccessToGame: 'У вас нет доступа к этой игре.',
    goHome: 'На главную',
    cancel: 'Отмена',
    save: 'Сохранить',
    refresh: 'Обновить',
    close: 'Закрыть',
    menu: 'Меню',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    clearField: 'Очистить: {{field}}',
    atLeast: '{{field}}: не меньше {{min}}',
  },
  crash: {
    title: 'На этой странице что-то сломалось',
    hint: 'Перезагрузите страницу или перейдите на главную. Если повторится, пришлите нам текст ниже.',
    reload: 'Перезагрузить',
  },
  errors: {
    sessionExpired: 'Сессия истекла',
    logInAgain: 'Войдите снова.',
    loginRequired: 'Нужно войти',
    logInToContinue: 'Войдите, чтобы продолжить.',
    withMessage: 'Ошибка: {{message}}',
    network: 'Ошибка: нет связи с сервером',
    logoutNetwork: 'Ошибка сети при выходе: {{error}}',
  },
  apiErrors: {
    unknown: 'Что-то пошло не так. Попробуйте ещё раз.',
    internal: 'Ошибка на сервере. Попробуйте ещё раз.',
    somePlayer: 'Игрок',
    invalid_request:
      'Некорректный запрос. Обновите страницу и попробуйте ещё раз.',
    login_required: 'Войдите, чтобы продолжить.',
    session_expired: 'Сессия истекла. Войдите снова.',
    bad_credentials: 'Неверная почта или пароль',
    user_not_in_players: 'Выберите среди игроков и себя',
    invalid_round: 'Некорректный результат раунда',
    invalid_penalty: 'Некорректный штраф',
    invalid_players: 'Выберите четырёх разных игроков',
    no_rounds: 'Нет раундов для отмены',
    too_late: 'Отменить уже нельзя: игра завершилась больше часа назад',
    empty_name: 'Укажите имя',
    long_name: 'Слишком длинное имя',
    empty_email: 'Укажите почту',
    long_email: 'Слишком длинный адрес почты',
    invalid_email: 'Некорректный адрес почты',
    empty_password: 'Укажите пароль',
    long_password: 'Слишком длинный пароль',
    missing_player_role: '{{name}} не игрок этого события',
    game_not_in_event: 'Эта игра не из этого события',
    invalid_event_type: 'Некорректный тип события',
    invalid_visibility: 'Некорректная видимость события',
    long_event_name: 'Слишком длинное название события',
    long_description: 'Слишком длинное описание',
    invalid_game_status: 'Некорректный статус игры',
    invalid_auth_token: 'Ссылка недействительна или устарела',
    event_forbidden: 'Нет доступа к этому событию',
    email_not_verified: 'Почта не подтверждена',
    game_not_found: 'Игра не найдена',
    player_not_found: 'Игрок не найден',
    game_not_live: 'Игра не идёт',
    game_not_ended: 'Игра ещё не завершена',
    event_not_found: 'Событие не найдено',
    log_changed:
      'Игра изменилась, пока вы её смотрели. Проверьте лог и попробуйте снова.',
    player_in_another_game:
      '{{name}} ещё играет в другой игре. Дождитесь её окончания.',
    invite_not_found: 'Ссылка-приглашение не действует',
    invalid_role: 'Неверные роли',
    not_member: 'Пользователь не участник события',
    player_role_in_game:
      '{{name}} сейчас играет. Роль игрока можно изменить после окончания игры.',
    owner_not_removable: 'Владельца нельзя удалить из события',
    member_in_current_game:
      '{{name}} сейчас играет. Удалите участника после окончания игры.',
    event_already_finished: 'Событие уже завершено',
    invalid_event_settings: 'Неверные настройки',
    invalid_game_rules: 'Неверные правила',
    event_rules_frozen:
      'В событии уже есть игры: его правила больше нельзя менять.',
    request_not_found: 'Заявки уже нет: её отозвали или на неё ответили',
    requests_closed: 'Событие не принимает заявки на вступление',
    request_declined: 'Ваша заявка на вступление отклонена',
    already_member: 'Вы уже участник этого события',
    event_full: 'В событии не осталось мест',
    invalid_player_limit: 'Лимит игроков должен быть не меньше 1',
    game_has_rounds:
      'Раунд уже внесён: прервать игру теперь может только судья.',
    event_has_ongoing_games:
      'В событии есть идущие игры. Сначала завершите или прервите их.',
    invalid_tournament_settings: 'Неверные настройки турнира',
    not_tournament: 'Это только для турниров',
    not_substitute: 'Этот участник — не замена турнира',
    too_many_substitutes: 'Замен больше, чем нужно столам ({{missing}})',
    already_seated: 'Он уже сидит на этом месте',
    player_and_substitute:
      'Участник не может быть одновременно игроком и заменой',
    participants_closed:
      'Первый тур начался: игроков больше нельзя добавлять и убирать (вместо этого игрок снимается)',
    tournament_not_started: 'Турнир ещё не начался',
    no_players: 'В турнире пока нет игроков',
    not_participant: 'У этого пользователя нет номера участника',
    not_drawn: 'Сначала проведите жеребьёвку номеров',
    tour_in_progress:
      'Идёт тур: следующий можно будет опубликовать после его завершения',
    tour_open:
      'Тур опубликован или идёт: завершите или отмените его, прежде чем завершать турнир',
    all_tours_played: 'Все туры сыграны',
    tables_incomplete: 'Для полных столов не хватает игроков: {{missing}}',
    tour_not_found: 'Нет опубликованной рассадки, которую можно отменить',
    seating_file_empty: 'В файле нет столов',
    seating_file_row:
      'Строка {{line}}: нужны шесть целых чисел от 1 — тур, стол, восток, юг, запад, север',
    seating_file_table_twice:
      'Строка {{line}}: стол {{table}} тура {{tour}} встречается дважды',
    seating_file_number_twice:
      'Строка {{line}}: номер {{number}} посажен в туре {{tour}} дважды',
    seating_file_table_missing:
      'В туре {{tour}} нет стола {{table}}: столы идут по порядку 1, 2, 3, …',
    file_seating_missing: 'Для тура {{tour}} нет столов из файла',
    file_seating_absent:
      'Тур {{tour}} из файла сажает номера, которые не играют (снялись или нет такого участника): {{numbers}}. Выберите для этого тура другой способ.',
    file_seating_unseated:
      'Тур {{tour}} из файла не сажает участников {{numbers}}',
    tour_already_seated:
      'Тур {{tour}} уже рассажен: его план больше не меняется',
    seating_file_tour:
      'В файле есть тур {{tour}}, а в турнире всего туров: {{tours}}',
    invalid_seating: 'Неизвестный способ рассадки',
    tables_still_playing: 'Ещё играют столов: {{playing}}',
    tour_finished: 'Тур завершён: отменять записи его игр больше нельзя',
    time_is_up: 'Время вышло: игра окончена',
    setting_frozen: 'Эту настройку больше нельзя менять',
    invalid_extra_minutes: 'Недопустимое добавляемое время',
  },
  auth: {
    tabs: 'Вход и регистрация',
    logIn: 'Вход',
    signUp: 'Регистрация',
    signIn: 'Войти',
    forgotPasswordLink: 'Забыли пароль?',
    email: 'Почта',
    emailRequired: 'Укажите почту',
    emailTooLong: 'Слишком длинный адрес почты',
    name: 'Имя',
    namePlaceholder: 'Иван Маджонгов',
    nameRequired: 'Укажите имя',
    nameTooLong: 'Слишком длинное имя',
    password: 'Пароль',
    passwordRequired: 'Укажите пароль',
    passwordTooLong: 'Слишком длинный пароль',
    showPassword: 'Показать пароль',
    hidePassword: 'Скрыть пароль',
    checkEmailTitle: 'Проверьте почту',
    checkEmailSent:
      'Мы отправили письмо. Откройте ссылку в нём, чтобы продолжить.',
    checkEmailSentTo:
      'Мы отправили письмо на <email>{{email}}</email>. Откройте ссылку в нём, чтобы продолжить.',
    resendVerification: 'Отправить ещё раз',
    verificationResent:
      'Если аккаунт не подтверждён, письмо для подтверждения отправлено',
    backToLogin: 'Ко входу',
    goToLogin: 'Перейти ко входу',
    verifyingEmail: 'Подтверждаем почту...',
    emailVerified: 'Почта подтверждена. Теперь можно войти.',
    verificationLinkInvalid: 'Ссылка для подтверждения неверна или устарела.',
    forgotPasswordTitle: 'Восстановление пароля',
    sendResetLink: 'Отправить ссылку',
    resetLinkSent: 'Если такая почта есть, ссылка для сброса отправлена',
    checkEmailForReset: 'Ссылка для сброса пароля в письме.',
    resetPasswordTitle: 'Новый пароль',
    resetLinkNoToken: 'В ссылке для сброса нет токена.',
    resetTokenMissing: 'Нет токена сброса',
    requestNewLink: 'Запросить новую ссылку',
    updatePassword: 'Сменить пароль',
    passwordUpdated: 'Пароль изменён. Войдите с новым паролем.',
  },
  profile: {
    title: 'Профиль',
    userId: 'ID пользователя',
    namePlaceholder: 'Введите имя',
    updated: 'Профиль сохранён',
  },
  eventStatus: {
    preparation: 'Подготовка',
    in_progress: 'Идёт',
    finished: 'Завершено',
  },
  timer: {
    left: 'Осталось времени',
    up: 'Время вышло',
    lastHand: 'Время вышло: {{hand}} — последняя раздача',
  },
  tables: {
    summary: 'Закончили: {{done}}/{{total}}',
    notSeated: 'Столы не рассажены',
    seat: 'Изменить, кто сидит за столом {{table}}',
    addTime: 'Добавить время столу {{table}}',
    ended: 'Закончили',
  },
  tours: {
    endsAt: 'Время тура выходит в {{time}}.',
    addTime: 'Добавить время',
    addTimeTitle: 'Добавить время столу {{table}}',
    minutes: 'Минуты',
    minutesRange: 'От {{min}} до {{max}} минут',
    addMinutes: 'Добавить {{n}} мин',
    timeAdded: 'Столу {{table}} добавлено {{n}} минут',
    extra: '+{{n}} мин',
    start: 'Начать тур {{n}}',
    playing_one: 'Ещё играет {{count}} стол.',
    playing_few: 'Ещё играют {{count}} стола.',
    playing_many: 'Ещё играют {{count}} столов.',
    playing_other: 'Ещё играют {{count}} стола.',
    allEnded: 'Все игры закончены: тур можно завершить.',
    finish: 'Завершить тур {{n}}',
    finishTitle: 'Завершение тура',
    finishPrompt:
      'Результаты тура войдут в рейтинг и станут окончательными: отменить записи игр тура после этого нельзя.',
    abort: 'Отменить тур',
    abortTitle: 'Отмена тура',
    abortPrompt:
      'Все игры тура будут отменены и не засчитаются; тур сыграют заново с рассадки. Это действие необратимо.',
    done: {
      publish: 'Рассадка тура {{n}} опубликована',
      start: 'Тур {{n}} начался',
      finish: 'Тур {{n}} завершён',
      abort: 'Тур {{n}} отменён',
    },
    tableStatus: {
      created: 'не начат',
      live: 'играют',
      ended: 'закончили',
      aborted: 'отменена',
    },
    title: 'Туры',
    current: 'Тур {{n}}: {{status}}',
    status: {
      draft: 'рассадка сгенерирована, не опубликована',
      published: 'рассадка опубликована',
      live: 'идёт',
      finished: 'завершён',
      aborted: 'отменён',
    },
    methodLabel: 'Способ рассадки',
    method: {
      random: 'Случайная',
      swiss: 'Швейцарская',
      interval: 'Интервальная',
      fixed: 'Из файла',
    },
    methodHint: {
      random:
        'Случайная рассадка {{players}} игроков с минимумом повторных встреч, подобранная вместе со следующими случайными турами. До публикации её видят только судьи, наблюдатели и организатор.',
      swiss:
        'Соседи по текущему рейтингу играют вместе (места 1–4, 5–8, …); разводятся, только чтобы избежать повторных встреч. До публикации её видят только судьи, наблюдатели и организатор.',
      interval:
        'По текущему рейтингу с шагом, равным числу столов: стол 1 получает места 1, 1+k, 1+2k, 1+3k. До публикации её видят только судьи, наблюдатели и организатор.',
      fixed:
        'Тур {{n}} из файла (план турнира, ниже): столы и ветра как там. До публикации её видят только судьи, наблюдатели и организатор.',
    },
    methodUsed: 'Рассадка: {{method}}',
    step: 'Шаг (места i, i+k, …)',
    stepPart: ', шаг {{step}}',
    avoidPart: ', без повторов',
    avoidRepeats: 'Избегать повторных встреч',
    noRepeats: 'Повторных встреч нет',
    repeatsSummary_one:
      '{{count}} повторная встреча · пара встречалась до {{maxMet}} раз · игроков с повторами: {{players}}',
    repeatsSummary_few:
      '{{count}} повторные встречи · пара встречалась до {{maxMet}} раз · игроков с повторами: {{players}}',
    repeatsSummary_many:
      '{{count}} повторных встреч · пара встречалась до {{maxMet}} раз · игроков с повторами: {{players}}',
    repeatsSummary_other:
      '{{count}} повторной встречи · пара встречалась до {{maxMet}} раз · игроков с повторами: {{players}}',
    places: 'места {{from}}–{{to}}',
    metBefore: 'Уже встречались: {{pairs}}',
    pair_one: '{{a}} – {{b}}',
    pair_few: '{{a}} – {{b}} (×{{count}})',
    pair_many: '{{a}} – {{b}} (×{{count}})',
    pair_other: '{{a}} – {{b}} (×{{count}})',
    generate: 'Сгенерировать рассадку тура {{n}}',
    generated: 'Рассадка тура {{n}} сгенерирована',
    draftHint:
      'Эту рассадку пока видят только судьи, наблюдатели и организатор. Опубликуйте её, чтобы игроки увидели свои столы, или сгенерируйте заново.',
    regenerate: 'Сгенерировать заново',
    publish: 'Опубликовать для игроков',
    needsDraw: 'Сначала проведите жеребьёвку номеров (ниже).',
    missing_one:
      'Для полных столов не хватает {{count}} игрока: добавьте игрока или замену.',
    missing_few:
      'Для полных столов не хватает {{count}} игроков: добавьте игроков или замены.',
    missing_many:
      'Для полных столов не хватает {{count}} игроков: добавьте игроков или замены.',
    missing_other:
      'Для полных столов не хватает {{count}} игроков: добавьте игроков или замены.',
    substitutesLabel: 'Замены в этом туре',
    pickSubstitutes_one:
      'Выберите ещё {{count}} замену, чтобы столы были полными.',
    pickSubstitutes_few:
      'Выберите ещё {{count}} замены, чтобы столы были полными.',
    pickSubstitutes_many:
      'Выберите ещё {{count}} замен, чтобы столы были полными.',
    pickSubstitutes_other:
      'Выберите ещё {{count}} замены, чтобы столы были полными.',
    substitutesHint: 'Замены дополняют столы; их места не идут в зачёт никому.',
    cancel: 'Отменить рассадку',
    cancelTitle: 'Отмена рассадки',
    cancelPrompt:
      'Столы тура будут удалены, рассадку можно будет сделать заново. Продолжить?',
    cancelled: 'Рассадка отменена',
    tables: 'Столы',
    table: 'Стол {{n}}',
    showByTables: 'Показать по столам',
    hideByTables: 'Скрыть по столам',
    byTables: 'Пересечения по столам',
  },
  tourPlan: {
    title: 'План турнира',
    hint: 'Как рассаживается каждый тур: генерация рассадки тура начинается с этого способа. Случайные туры подбираются вместе, чтобы во всех было как можно меньше повторных встреч.',
    tour: 'Тур {{n}}',
    seated: 'рассажен',
    edit: 'Изменить',
    editTour: 'Изменить тур {{n}}',
    editTitle: 'Рассадка тура {{n}}',
    saved: 'План тура {{n}} сохранён',
    fileTitle: 'Рассадка из файла',
    fileSummary_one:
      'Тур {{tours}} · столов: {{tables}} · номеров участников: {{players}}',
    fileSummary_few:
      'Туры {{tours}} · столов: до {{tables}} · номеров участников: {{players}}',
    fileSummary_many:
      'Туры {{tours}} · столов: до {{tables}} · номеров участников: {{players}}',
    fileSummary_other:
      'Туры {{tours}} · столов: до {{tables}} · номеров участников: {{players}}',
    fileRepeats_one:
      '{{count}} повторная встреча · пара встречается до {{maxMet}} раз',
    fileRepeats_few:
      '{{count}} повторные встречи · пара встречается до {{maxMet}} раз',
    fileRepeats_many:
      '{{count}} повторных встреч · пара встречается до {{maxMet}} раз',
    fileRepeats_other:
      '{{count}} повторной встречи · пара встречается до {{maxMet}} раз',
    fileHint:
      'Своя рассадка: файл CSV, строка на стол — тур, стол, восток, юг, запад, север, номерами участников. Запятая или точка с запятой; строка заголовков допустима. Её туры планируются «Из файла».',
    import: 'Загрузить файл',
    reimport: 'Загрузить другой файл',
    imported: 'Рассадка загружена',
    tooLarge: 'Файл слишком большой для рассадки',
    delete: 'Удалить рассадку из файла',
    deleted: 'Рассадка из файла удалена',
    deleteTitle: 'Удалить рассадку из файла',
    deletePrompt:
      'Столы из файла будут удалены; туры с планом «Из файла» станут случайными. Уже рассаженные туры не изменятся.',
  },
  tournamentDesk: {
    menu: 'Турнир',
    title: 'Турнир — {{name}}',
    sections: {
      seating: 'Рассадка и туры',
      tables: 'Столы',
      participants: 'Участники и жеребьёвка',
    },
    participants: 'Участники [{{n}}]',
    participantsList: 'Участники',
    noPlayers: 'Игроков пока нет. Добавьте их в «Управление» → «Участники».',
    drawnHint:
      'Номера разыграны. При изменении состава нужна новая жеребьёвка.',
    closedHint: 'После начала первого тура пережеребьёвку провести нельзя.',
    notDrawnHint:
      'Номера участников для текущего состава ещё не разыграны. Жеребьёвка нужна до рассадки первого тура.',
    draw: 'Провести жеребьёвку',
    redraw: 'Провести заново',
    drawn: 'Номера разыграны',
    redrawTitle: 'Новая жеребьёвка',
    redrawPrompt: 'Все получат новые случайные номера. Продолжить?',
    withdraw: 'Снять',
    withdrawTitle: 'Снятие с турнира',
    withdrawPrompt:
      '{{name}} снимается с турнира: сыгранные игры остаются в рейтинге, в следующие туры не рассаживается. Вернуть игрока в основной состав уже будет нельзя.',
    withdrawn: '{{name}} снялся с турнира',
    withdrewMark: 'снялся',
  },
  tournament: {
    timeUpFrozen: 'Нельзя изменить после начала первого тура.',
    title: 'Турнир',
    hint: 'Число туров, их длина и что происходит, когда время тура вышло.',
    tours: 'Туры',
    tourMinutes: 'Длина тура, минут',
    tourMinutesRange: 'От {{min}} до {{max}} минут',
    tiesLabel: 'Равные по ТО и ИО',
    ties: {
      share: 'Делят место',
      h2h_first: 'Личная встреча, затем первые места',
      first_h2h: 'Первые места, затем личная встреча',
      h2h: 'Личная встреча',
      first: 'Первые места',
      number: 'Только номер жеребьёвки',
    },
    tiesHint:
      'Личная встреча — в общих играх кто чаще набирал больше ИО. Первые места — сколько игр выиграно. Если всё равно: выше меньший номер жеребьёвки.',
    timeUpLabel: 'Когда время вышло',
    timeUp: {
      finish_hand: 'Текущая раздача доигрывается до конца',
      extra_hands: 'Текущая раздача и ещё несколько',
      stop_now: 'Игра заканчивается сразу, текущая раздача не считается',
    },
    timeUpShort: {
      finish_hand: 'по истечении времени доигрывается текущая раздача',
      extra_hands_one: 'по истечении времени — текущая раздача и ещё {{count}}',
      extra_hands_few: 'по истечении времени — текущая раздача и ещё {{count}}',
      extra_hands_many:
        'по истечении времени — текущая раздача и ещё {{count}}',
      extra_hands_other:
        'по истечении времени — текущая раздача и ещё {{count}}',
      stop_now: 'по истечении времени игра заканчивается сразу',
    },
    extraHands: 'Ещё раздач после текущей',
    summary_one: '{{count}} тур по {{minutes}} минут',
    summary_few: '{{count}} тура по {{minutes}} минут',
    summary_many: '{{count}} туров по {{minutes}} минут',
    summary_other: '{{count}} тура по {{minutes}} минут',
    saved: 'Настройки турнира сохранены',
  },
  roles: {
    owner: 'Владелец',
    player: 'Игрок',
    referee: 'Судья',
    observer: 'Наблюдатель',
    substitute: 'Замена',
  },
  eventType: {
    regular: 'Обычное',
    tournament: 'Турнир',
  },
  whoSees: {
    private: 'Только участники',
    public: 'Все',
    hint: {
      private:
        'Событие видят только его участники: рейтинг, игры, список участников. Остальные не видят его вовсе.',
      public:
        'Событие видят все, в том числе без входа: рейтинг, игры, список участников. Емейлы не показываются никогда, управление остаётся за вами.',
    },
  },

  events: {
    title: 'События',
    event: 'Событие',
    newEvent: 'Новое событие',
    noEvents: 'Нет доступных событий.',
    selectEvent: 'Выбрать событие',
    selectFirst: 'Сначала выберите событие',
    noAccessTo: 'Нет доступа к событию «{{name}}»',
    noAccessToSelected: 'Выбранное событие больше недоступно',
    loadingEvent: 'Загрузка события...',
    loadingEvents: 'Загрузка событий...',
    loadFailed: 'Не удалось загрузить события.',
    notParticipating: 'Вы не участвуете ни в одном событии.',
    finished: 'Завершено',
    createTitle: 'Новое событие',
    create: 'Создать',
    created: 'Событие создано',
    rulesAfterCreate:
      'Правила игры и остальные настройки можно задать после создания в меню «Управление» события.',
    general: 'Общее',
    name: 'Название',
    description: 'Описание',
    nameRequired: 'Укажите название',
    nameTooLong: 'Слишком длинное название (не больше {{max}} символов)',
    descriptionTooLong: 'Слишком длинное описание (не больше {{max}} символов)',
    finishedReadOnly: 'Событие завершено: можно изменить только видимость.',
    type: 'Тип',
    whoSees: 'Кто видит событие',
    manage: 'Управление',
    manageWithRequests: 'Управление (заявок: {{n}})',
    manageTitle: 'Управление — {{name}}',
    manageSections: 'Разделы управления событием',
    overview: 'Основное',
    saveChanges: 'Сохранить',
    updated: 'Событие сохранено',
    rating: 'Рейтинг',
    ratingTitle: 'Рейтинг — {{name}}',
    liveGames: 'Идущие игры',
    liveGamesTitle: 'Идущие игры — {{name}}',
    tourTablesHidden:
      'Идёт тур {{n}}: его столы видят судьи, наблюдатели, организатор и игроки, которые уже доиграли свою игру.',
    noLiveGames: 'Сейчас игр нет',
    finishedGames: 'Завершённые игры',
    finishedGamesTitle: 'Завершённые игры — {{name}}',
    noFinishedGames: 'Завершённых игр нет',
    finishEvent: 'Завершить событие',
    finishConfirmTitle: 'Завершить событие?',
    finishConfirmPrompt:
      'Вы уверены, что хотите завершить событие? Это нельзя отменить.',
    finishConfirmPromptTournament:
      'Завершить турнир? Это возможно, только когда ни один тур не опубликован и не идёт: сначала завершите или отмените тур. Это нельзя отменить.',
    finishedToast: 'Событие завершено',
    userNumber: 'Пользователь #{{id}}',
    players: 'Игроки',
    playersOfLimit: '{{n}} / {{limit}}',
    referees: 'Судьи',
    observers: 'Наблюдатели',
    createdAt: 'Создано',
    rules: 'Правила',
    finishedCount: 'Завершённые ({{n}})',
    search: 'Поиск событий',
    clearSearch: 'Очистить поиск',
    nothingFound: 'Нет событий с «{{query}}» в названии',
    myEventsCount: 'Мои ({{n}})',
    publicEventsCount: 'Публичные ({{n}})',
    noPublicEvents: 'Публичных событий пока нет',
    moreNames: 'ещё {{n}}',
    fewerNames: 'Свернуть',
  },
  rules: {
    title: 'Правила игры',
    preset: 'Взять за основу',
    presets: {
      standard: 'Стандарт MCR',
      short: 'Короткая',
    },
    hands: 'Раздачи',
    minHand: 'Минимальная рука',
    minHandRange: 'От {{min}} до {{max}}',
    editableHint:
      'Правила можно менять только до первой игры: все игры рейтинга идут по одним правилам.',
    frozen: 'Нельзя изменить, если сыграна хотя бы одна игра.',
    finishedReadOnly: 'Событие завершено: его правила больше нельзя менять.',
    saved: 'Правила сохранены',
    handsCount_one: '{{count}} раздача',
    handsCount_few: '{{count}} раздачи',
    handsCount_many: '{{count}} раздач',
    handsCount_other: '{{count}} раздачи',
    minHandValue: 'минимальная рука {{value}}',
  },
  eventSettings: {
    title: 'Настройки',
    finishedReadOnly: 'Событие завершено: его настройки больше нельзя менять.',
    permissions: 'Права',
    hint: 'Можно менять в любой момент.',
    permissionsHintTournament:
      'Судьи всегда могут отменить последнюю сдачу и внести штраф, в том числе из просмотра игры.',
    permissionsHint:
      'Судьи всегда могут завершить и прервать игру, отменить последнюю сдачу и внести штраф, в том числе из просмотра игры.',
    finishGame: 'Досрочно завершить игру',
    finish: {
      referees: 'Только судьи',
      seated: 'Также игроки за столом',
    },
    abortGame: 'Прервать игру',
    abort: {
      referees: 'Только судьи',
      seated_before_first_round: 'Также игроки за столом, до первого раунда',
      seated: 'Также игроки за столом, в любой момент',
    },
    undoRound: 'Отменить последнюю сдачу',
    undo: {
      referees: 'Только судьи',
      seated: 'Также игроки за столом, пока игра идёт',
    },
    undoBySeated: 'игроки отменяют сдачи',
    penalties: 'Вносить штрафы и ложный маджонг',
    penaltiesBy: {
      referees: 'Только судьи',
      seated: 'Также игроки за столом',
    },
    penaltiesByReferees: 'штрафы вносят только судьи',
    rating: 'Рейтинг',
    ratingHint:
      'Игроки с меньшим числом законченных игр показываются под рейтингом, без места.',
    minRatingGames: 'Минимум игр для места',
    minRatingGamesRange: 'От {{min}} до {{max}}',
    minRatingGamesValue_one: 'место в рейтинге после {{count}} игры',
    minRatingGamesValue_few: 'место в рейтинге после {{count}} игр',
    minRatingGamesValue_many: 'место в рейтинге после {{count}} игр',
    minRatingGamesValue_other: 'место в рейтинге после {{count}} игры',
    saved: 'Настройки сохранены',
    finishByReferees: 'завершают игры только судьи',
    abortByReferees: 'прерывают игры только судьи',
    abortBySeated: 'игроки прерывают игры в любой момент',
  },
  invite: {
    section: 'Ссылка-приглашение',
    offHint:
      'Кто откроет ссылку, войдя в аккаунт, станет игроком события. Сейчас ссылка выключена.',
    onHint: 'Кто откроет ссылку, войдя в аккаунт, станет игроком события.',
    create: 'Создать ссылку',
    created: 'Ссылка-приглашение создана',
    qr: 'QR-код ссылки-приглашения',
    copy: 'Скопировать',
    copied: 'Ссылка скопирована',
    copyFailed: 'Не удалось скопировать ссылку',
    share: 'Поделиться',
    shareTitle: 'Присоединиться к событию',
    replace: 'Новая ссылка',
    replaceTitle: 'Заменить ссылку',
    replacePrompt:
      'Текущая ссылка и её QR-код перестанут работать. Создать новую?',
    turnOff: 'Выключить',
    turnOffTitle: 'Выключить ссылку',
    turnOffPrompt:
      'Ссылка и её QR-код перестанут работать. Участники останутся.',
    turnedOff: 'Ссылка-приглашение выключена',
    loadFailed: 'Не удалось загрузить ссылку-приглашение.',
    title: 'Вас приглашают в событие',
    join: 'Присоединиться игроком',
    joined: 'Вы присоединились к событию',
    signInToJoin: 'Войти, чтобы присоединиться',
    alreadyMember: 'Вы уже участник этого события.',
    openEvent: 'Открыть событие',
    invalid: 'Ссылка-приглашение не действует',
    invalidHint:
      'Возможно, её выключили или заменили. Попросите у организатора новую.',
  },
  joinRequests: {
    sectionWithCount: 'Заявки на вступление [{{n}}]',
    accept: 'Принимать заявки',
    acceptHint:
      'Пользователь, вошедший в аккаунт, может попросить вступить на странице события; вы принимаете или отклоняете каждую заявку.',
    privateHint:
      'Заявки работают, только пока событие публичное: сделайте его публичным в «Обзоре».',
    limit: 'Ограничить число игроков',
    limitLabel: 'Не больше игроков',
    limitHint:
      'Когда мест нет, событие не принимает заявки, а ссылка-приглашение — новых игроков. Добавить игроков вручную по-прежнему можно.',
    save: 'Сохранить',
    saved: 'Сохранено',
    pendingTitle: 'Ждут ответа',
    loadFailed: 'Не удалось загрузить заявки.',
    none: 'Заявок нет',
    acceptOne: 'Принять',
    decline: 'Отклонить',
    declineTitle: 'Отклонить заявку',
    declinePrompt:
      'Отклонить заявку {{name}}? Повторно попросить вступить не получится, но вы можете пригласить или добавить этого пользователя.',
    accepted: '{{name}} теперь игрок',
    declinedToast: 'Заявка {{name}} отклонена',
    ask: 'Попросить вступить',
    signInToAsk: 'Войти, чтобы попросить вступить',
    sent: 'Заявка отправлена',
    pending: 'Ваша заявка ждёт ответа организатора.',
    withdraw: 'Отозвать заявку',
    withdrawn: 'Заявка отозвана',
    declined: 'Ваша заявка на вступление отклонена.',
    full: 'В событии не осталось мест.',
  },
  members: {
    title: 'Участники',
    titleWithCount: 'Участники [{{n}}]',
    addTitle: 'Добавить участников',
    addHint:
      'Участник не может быть одновременно и основным игроком, и заменой.\nЗамена не играет, пока её не посадит за стол судья.',
    refereeOnlyHint: 'Ходом турнира может управлять только судья.',
    user: 'Пользователь',
    roles: 'Роли',
    add: 'Добавить',
    added: 'Участник добавлен',
    remove: 'Убрать',
    removed: 'Участник убран',
    removeConfirmTitle: 'Убрать участника',
    removeConfirmPrompt: 'Убрать {{name}} из события?',
    finishedReadOnly:
      'Событие завершено: состав участников больше не меняется.',
    none: 'Участников пока нет',
    rolesOf: 'Роли: {{name}}',
    editRoles: 'Изменить роли: {{name}}',
    rolesHint: 'Участник обязан иметь хотя бы одну роль.',
    ownerRolesHint:
      'Владелец может снять с себя любые роли и всё равно управляет событием.',
    rolesSaved: 'Роли сохранены',
    searchHint: 'Имя (от 2 букв) или ID пользователя',
  },
  rating: {
    name: 'Игрок',
    games: 'Игры',
    tp: 'ТО',
    gp: 'ИО',
    noGames: 'Игр пока нет',
    belowMinimum_one: 'Меньше {{count}} игры',
    belowMinimum_few: 'Меньше {{count}} игр',
    belowMinimum_many: 'Меньше {{count}} игр',
    belowMinimum_other: 'Меньше {{count}} игры',
    notPlayedYet: 'Ещё не играли',
  },
  seat: {
    title: 'Стол {{table}}: замена',
    seatLabel: 'Место',
    seatOption: '{{wind}} {{number}} · {{name}}',
    sitsNow: 'Сейчас там сидит {{name}}.',
    who: 'Кто сядет',
    back: '{{name}}: вернуть за стол',
    busy: '{{name}} (за столом {{table}})',
    noSubstitutes:
      'В турнире нет замен. Добавьте их в Управление → Участники с ролью «замена».',
    outcome: 'Что получит {{name}} за тур',
    usual: 'Результат места',
    forfeit: '0 / 0',
    usualHint: 'Результат места засчитывается игроку, как будто он играл.',
    forfeitHint:
      'Игрок получает за тур 0 ТО и 0 ИО; ТО за это место не получает никто, соперники получают свои.',
    latePenalty: 'Штраф за опоздание',
    noPenalty: 'Без штрафа',
    fromNextHand: 'С ближайшей раздачи. Счёт места сохраняется.',
    seat: 'Посадить',
    backButton: 'Вернуть',
    seated: 'Стол {{table}}: замена посажена',
    backDone: '{{name}} вернулся за стол',
    backNoFine: '{{name}} вернулся за стол, но штраф не записан',
    for: 'за {{name}}',
    forfeitMark: '0 / 0',
  },
  screen: {
    open: 'Общий экран',
    viewLabel: 'Что показывает экран',
    view: {
      auto: 'Авто',
      seating: 'Рассадка',
      rating: 'Рейтинг',
      timer: 'Таймер',
    },
    fullScreen: 'На весь экран',
    tour: 'Тур {{n}}',
    status: {
      draft: 'рассадка готовится',
      published: 'найдите свой стол',
      live: 'идёт',
      finished: 'завершён',
      aborted: 'прерван',
    },
    preparing: 'Тур {{n}}: рассадка готовится',
    noTours: 'Турнир ещё не начался',
    timeUp: 'Время вышло',
    seating: 'Рассадка',
    tableEnded: 'доиграли',
    nothingYet: 'Рассадка и рейтинг появятся здесь, когда будут.',
  },
  tourRating: {
    after: 'Положение после тура {{n}}',
    noTours: 'Ещё ни один тур не завершён',
    inProgress: 'идёт тур {{n}}',
    viewLabel: 'Вид рейтинга',
    totals: 'Итоги',
    byTour: 'По турам',
    tourLabel: 'Тур',
    tourColumn: 'Тур {{n}}',
    exportCsv: 'Скачать CSV',
    fileName: 'рейтинг',
    csv: {
      place: 'Место',
      number: 'Номер',
      name: 'Игрок',
      tourTP: 'Тур {{n}} ТО',
      tourGP: 'Тур {{n}} ИО',
      withdrew: 'Снялся',
      yes: 'да',
    },
  },
  games: {
    gameNumber: 'Игра #{{id}}',
    gameWithPlayers: 'Игра #{{id}}: {{players}}',
    round: 'Раунд {{round}}',
    ended: 'Игра окончена',
    noPlayers: 'Нет игроков',
    loadMore: 'Показать ещё',
  },
  stats: {
    inEvent: 'Статистика в событии «{{name}}»',
    gamesTitle: 'Игры',
    games: 'Игры',
    places: 'Места',
    place: '{{place}}-е место',
    averagePlace: 'в среднем {{place}}',
    avgTP: 'Средние TP',
    avgGP: 'Средние GP',
    bestGame: 'Лучшая игра',
    worstGame: 'Худшая игра',
    handsTitle: 'Раздачи',
    hands: 'Сыграно раздач',
    wins: 'Выигрыши',
    selfDraws: 'Со стены',
    dealInWins: 'Наброс',
    penaltiesOnly: 'Штрафы очками',
    avgWin: 'Средняя выигравшая рука',
    maxWin: 'Самая дорогая рука',
    dealIns: 'Набросил',
    draws: 'Ничьи',
    penalties: 'Штрафы',
    falseMahjongs: 'Ложные маджонги',
    countShare: '{{n}} ({{share}}%)',
  },
  history: {
    result: 'ТО: {{tp}}, ИО: {{gp}}',
    loadFailed: 'Не удалось загрузить результаты',
    noResult: 'Нет результата',
    sections: 'Разделы истории',
    games: 'Игры',
    stats: 'Статистика',
  },
  winds: {
    east: 'Восток',
    south: 'Юг',
    west: 'Запад',
    north: 'Север',
  },
  draft: {
    clear: 'Очистить',
    shuffle: 'Перемешать',
    play: 'Играть',
    cannotStart: 'В этом событии вы не можете начать игру',
    pickYourself: 'Чтобы начать игру, выберите среди игроков и себя',
  },
  roundEntry: {
    outcome: 'Итог',
    draw: 'Ничья',
    self: 'Со\u00a0стены',
    dealIn: 'Наброс',
    penalty: 'Штраф',
    penaltyType: 'Вид штрафа',
    falseMahjong: 'Ложный\u00a0маджонг',
    handValue: 'Стоимость руки',
    fine: 'Штраф',
    forceNextRound: 'Конец раунда',
    ok: 'OK',
    won: '{{name}} выиграл(а)',
    dealtIn: '{{name}} набросил(а)',
    fined: '{{name}} оштрафован(а)',
  },
  game: {
    tourTable: 'Тур {{tour}} · Стол {{table}}',
    tourNotStarted:
      'Тур ещё не начался. Нажмите «Обновить», когда судья его запустит.',
    enterPenalty: 'Ввести штраф, раунд {{round}}',
    enterRound: 'Ввести итог раунда {{round}}',
    tableMenu: 'Меню стола',
    logs: 'Лог',
    fans: 'Фаны',
    rotateClockwise: 'Повернуть по часовой',
    rotateCounterclockwise: 'Повернуть против часовой',
    finish: 'Завершить',
    finished: 'Игра завершена',
    finishConfirmTitle: 'Завершить игру?',
    finishConfirmPrompt:
      'Вы уверены, что хотите завершить игру? Игра будет засчитана, результат станет окончательным.',
    abort: 'Прервать',
    aborted: 'Игра прервана',
    abortConfirmTitle: 'Прервать игру?',
    abortConfirmPrompt:
      'Вы уверены, что хотите прервать игру? Игра НЕ будет засчитана. Это нельзя отменить.',
    undoLastRound: 'Отменить раунд',
    undo: 'Отменить',
    undoConfirmPrompt: 'Отменить последний раунд? Вернуть его будет нельзя.',
    lastRoundUndoneToast: 'Последний раунд отменён',
    cannotUndoFinal: 'Последний раунд игры нельзя отменить',
    checkLogAndRetry: 'Проверьте лог и при необходимости отмените снова.',
    checkTableAndRetry:
      'Проверьте обновлённый стол и при необходимости введите снова.',
    penaltyAdded: 'Штраф записан',
    roundAlreadyEntered: 'Раунд {{round}} уже введён',
    lastRoundUndone: 'Последний раунд отменён',
    lastEntryUndone: 'Последняя запись отменена',
    lastEntryAlreadyUndone: 'Последняя запись уже отменена',
    penaltyJustEntered: 'Только что записан штраф',
    roundJustEntered: 'Только что введён раунд',
    ended: 'Игра окончена',
    wasAborted: 'Игра прервана',
    notFound: 'Ошибка: игра не найдена',
    notAvailable: 'Игра недоступна',
    notLiveOrFinished: 'Эта игра не идёт и не завершена.',
    liveHiddenTitle: 'Игра идёт',
    liveHiddenText:
      'Столы идущего тура скрыты, пока вы не завершите свою игру в этом туре.',
  },
  fans: {
    table: 'Список фанов',
    no: '№',
    name: 'Фан',
    description: 'Описание',
    points: 'Очки',
    image: 'То же, но красивее.jpg',
  },
  delta: {
    title: 'Пороги мест',
    close: 'Закрыть пороги мест',
    showFor: 'Пороги мест для игрока {{name}}',
    playerNotFound: 'Игрок не найден',
    backToTable: 'К столу',
    backToDelta: 'К дельте',
    howToRead: 'Как читать',
    self: 'Со\u00a0стены',
    win: 'Со сброса',
    dealIn: 'Наброс',
    place: '{{place}} место',
    tiedPlace: '{{place}} место, поровну',
    wind: 'Ветер {{wind}}',
    scoreDifferenceValue: 'Разница в очках: {{gap}}',
    winOnDiscard: 'Выигрыш со сброса этого игрока',
    dealIntoWin: 'Наброс в руку этого игрока',
    selfDrawThresholds: 'Пороги для выигрыша со стены',
    noHigherPlace: 'Со стены место не поднять',
    you: 'Вы',
    helpTitle: 'Как читать дельту',
    closeHelp: 'Закрыть справку',
    helpIntro:
      'Пример счёта и типичных порогов. Число перед стрелкой — стоимость руки в фанах, кружок — место, которое она даёт. Знак «=» означает делёж места.',
    labelIdentity: 'Ветер, имя, счёт',
    scoreDifference: 'Разница в очках',
    selectedPlayer: 'Выбранный игрок',
    selfDraw: 'Со стены',
    helpSelf:
      '<b>Со стены:</b> сколько фанов нужно, чтобы подняться выше, выиграв со стены.',
    helpWin:
      '<b>Со сброса:</b> сколько фанов нужно, чтобы занять место, выиграв со сброса этого соперника.',
    helpDealIn:
      '<b>Наброс:</b> при какой стоимости руки соперника наброс в неё опустит вас ниже.',
    helpDelta:
      '<b>Δ:</b> очки выбранного игрока минус очки соперника. Плюс — выбранный впереди.',
    helpPlaces:
      'Каждое достижимое место показано один раз. Отдельное место показывается вместо дележа, даже если для него нужна рука дороже.',
  },
  guide: {
    title: 'Руководство MaCRa',
    subtitle:
      'Как играть, смотреть игры и проводить события и турниры в MaCRa.',
    back: 'Все разделы руководства',
    contents: 'На этой странице',
    placeholder: 'Шаги и скриншоты добавим в следующих обновлениях.',
    related: 'Смотрите также',
    parts: {
      start: {
        title: 'Начало работы',
        description:
          'Регистрация, вход, сброс пароля и настройки на этом устройстве.',
      },
      players: {
        title: 'Игрокам',
        description:
          'Как найти событие, начать игру, вводить раунды и смотреть результаты.',
      },
      referees: {
        title: 'Судьям',
        description:
          'Отмена раундов, завершение и прерывание игр, работа за турнирным столом.',
      },
      organizers: {
        title: 'Организаторам',
        description:
          'Создание события, его правила, права, участники и настройки турнира.',
      },
      tournaments: {
        title: 'Турниры',
        description:
          'Участники, рассадка, туры, таймер, замены и рейтинг по турам.',
      },
    },
    start: {
      title: 'Начало работы',
      intro: 'Создайте аккаунт, войдите и настройте MaCRa под свой телефон.',
      sections: {
        account: 'Регистрация и вход',
        resetPassword: 'Сброс пароля',
        profile: 'Профиль',
        settings: 'Настройки на устройстве',
        navigation: 'Как устроена навигация',
      },
      account: {
        intro:
          'Откройте «Войти» (или «Войти, чтобы играть» на главной) и выберите вкладку «Вход» или «Регистрация».',
        step1:
          'Чтобы создать аккаунт, откройте «Регистрация», введите email, имя и пароль и нажмите «Зарегистрироваться».',
        step2:
          'Мы отправим письмо для подтверждения email. Откройте ссылку из него и нажмите «Перейти ко входу».',
        step3:
          'Для входа введите email и пароль и нажмите «Войти». Если email ещё не подтверждён, откроется экран «Проверьте почту».',
        note: 'Имена могут повторяться; ваш ID пользователя в профиле отличает вас от тёзок. Регистр букв в email не важен.',
      },
      resetPassword: {
        intro: 'Откройте ссылку «Забыли пароль?» на вкладке «Вход».',
        step1:
          'Введите email и нажмите «Отправить ссылку». Если адрес существует, придёт письмо со ссылкой.',
        step2:
          'Откройте ссылку, введите новый пароль и нажмите «Сменить пароль».',
        step3: 'Войдите с новым паролем.',
      },
      profile: {
        intro:
          'Профиль в меню пользователя показывает ваше имя и ID пользователя.',
        bullet1:
          'Измените имя и нажмите «Сохранить» — имя в шапке обновится сразу.',
        bullet2:
          'ID пользователя — номер, по которому другие могут найти вас при добавлении в событие или за стол.',
        bullet3: 'Ваш email никогда не показывается другим пользователям.',
      },
      settings: {
        intro:
          'Настройки в меню пользователя хранятся на этом устройстве и доступны даже без аккаунта.',
        bullet1:
          'Язык: English или Русский. Он сразу меняет все экраны и руководство.',
        bullet2:
          'Размер текста за столом: S, M или L. Он увеличивает имена, аватары и очки за столом (/now) и в просмотре игры; по умолчанию S.',
        note: 'Обе настройки сохраняются на устройстве и остаются после входа и выхода.',
      },
      navigation: {
        intro:
          'Шапка есть на каждой странице: логотип открывает главную, «События» — список событий, аватар справа вверху — меню пользователя.',
        bullet1:
          'После входа в меню есть «Профиль», «Настройки», текущее событие с «Сменить событие», ссылка «Руководство» и «Выйти». У гостя — «Войти», «Настройки» и «Руководство».',
        bullet2:
          'На главной показано выбранное событие и кнопки «Текущая игра», «Новая игра», «Последняя игра» и «Сыгранные игры».',
        bullet3:
          'На страницах событий и игр в правом нижнем углу есть кнопка ≡ с доступными вам действиями.',
      },
    },
    players: {
      title: 'Игрокам',
      intro:
        'Здесь описаны обычные события: как в них вступить, сыграть игру и посмотреть результаты. Турнирным играм посвящены отдельные разделы.',
      sections: {
        events: 'Как найти и выбрать событие',
        join: 'Как вступить в событие',
        newGame: 'Как начать новую игру',
        table: 'Стол',
        enterRound: 'Как ввести раунд',
        penalty: 'Штрафы и ложный маджонг',
        undo: 'Как отменить раунд',
        finish: 'Как завершить или прервать игру',
        results: 'Результаты, график и лог',
        watching: 'Как смотреть игры',
        rating: 'Рейтинг, история и статистика',
        tournament: 'Игра в турнире',
      },
      tableSample: {
        intro:
          'Текущая игра открывается на /now. Четыре места смотрят в центр стола; игрок с этого телефона сидит снизу.',
        alt: 'Стол игры на телефоне с четырьмя пронумерованными пометками: кнопка раунда, кнопка Δ, «Обновить» и меню стола',
        caption: 'Стол на телефоне. Цифры совпадают с шагами ниже.',
        step1:
          'Кнопка раунда. Нажмите на большой иероглиф в центре, чтобы ввести раунд.',
        step2: 'Кнопка Δ. Открывает пороги позиции для этого игрока.',
        step3: 'Обновить. Загружает свежие очки с других устройств.',
        step4:
          'Меню (≡). Открывает «Лог», «Фаны», «Отменить раунд», «Завершить» и «Прервать».',
        note: 'Очки сами не меняются: нажимайте «Обновить», когда другие игроки ввели раунд. Размер текста за столом настраивается в «Настройках».',
      },
      enterRoundSample: {
        intro:
          'Раунд вводится из центра стола. Клавиатура не нужна: выберите исход и отметьте игроков на местах.',
        alt: 'Ввод раунда на телефоне с четырьмя пронумерованными пометками: кнопки исхода, знаки «+» и «−» у мест, изменение стоимости руки и кнопка «OK»',
        caption: 'Ввод выигрыша набросом. Цифры совпадают с шагами ниже.',
        step1:
          'Исход. Выберите «Ничья», «Со стены», «Наброс» или «Штраф». Здесь выбран «Наброс».',
        step2:
          'Метки у мест. Нажмите «+» у победителя раздачи и «−» у игрока, с которого набросили.',
        step3:
          'Стоимость руки. Меняйте кнопками «−» / «+» или введите число; оно не может быть меньше минимальной руки в игре.',
        step4: 'ОК. Добавляет раунд и обновляет очки. Ввод закрывается.',
        note: 'Если кто-то уже ввёл раунд раньше, MaCRa откажет во входе и обновит стол: проверьте очки и введите раунд заново, если его нет.',
        related: 'Штрафы и ложный маджонг',
      },
      events: {
        intro: 'Нажмите «События» в шапке, чтобы открыть список событий.',
        step1:
          'Вкладки «Мои (N)» и «Публичные (N)» переключают ваши события и публичные. Гости видят только публичные события.',
        step2:
          'Поиск событий фильтрует обе вкладки по части названия; завершённые события свёрнуты в «Завершённые (N)».',
        step3:
          'Нажмите на событие, чтобы открыть его обзор. Вошедшие пользователи создают событие кнопкой + в правом нижнем углу.',
      },
      join: {
        intro:
          'Попасть в событие можно двумя способами: по ссылке-приглашению от организатора или по заявке на вступление.',
        step1:
          'Ссылка-приглашение: откройте ссылку и нажмите «Присоединиться игроком». Гостю сначала нужно нажать «Войти, чтобы присоединиться» и вернуться по ссылке.',
        step2:
          'После присоединения событие становится выбранным и открывается на своей странице. Если вы уже участник, страница сообщит об этом.',
        step3:
          'Чтобы попроситься в публичное событие, откройте его страницу и нажмите «Попросить вступить» (гостю — «Войти, чтобы попросить вступить»).',
        step4:
          'Пока заявка ждёт ответа, страница сообщает об этом и предлагает «Отозвать заявку». Организатор принимает или отклоняет её; отклонённый пользователь видит ответ и больше не может попроситься.',
      },
      newGame: {
        intro: 'Откройте главную с выбранным событием и нажмите «Новая игра».',
        step1:
          'Заполните четыре места — Восток, Юг, Запад, Север — вводя часть имени или ID пользователя. ID рядом с именем отличает тёзок.',
        step2: 'Среди четырёх игроков должны быть вы сами.',
        step3:
          '«Очистить» освобождает все места, «Перемешать» меняет их местами.',
        step4:
          'Нажмите «Играть», чтобы начать игру. Если кто-то ещё играет за другим столом, приложение объяснит это и сохранит выбранных игроков.',
      },
      penalty: {
        intro:
          'Штрафы и ложный маджонг вводятся из центра стола — это исходы того же ввода раунда.',
        step1: 'Нажмите на иероглиф раунда и выберите исход «Штраф».',
        step2: 'В «Вид штрафа» оставьте «Штраф» или выберите «Ложный маджонг».',
        step3: 'Нажмите «−» у игрока, которому записывается штраф.',
        step4:
          'Выберите штраф для обычного наказания (5, 10, 20, 30, 40, 50 или 60) или 30 / 60 для ложного маджонга. Включите «Конец раунда», если штраф должен завершить раунд без основного исхода.',
        step5:
          'Нажмите OK. Без «Конец раунда» штраф записывается, а раунд продолжается — исход раунда можно ввести после него.',
        note: 'Штраф снимает очки только с нарушителя. Если событие оставляет штрафы судьям, «Штраф» за столом недоступен; судья вносит их из просмотра игры.',
      },
      undo: {
        intro:
          'Ошибку исправляют отменой последней записи игры — по одной записи за раз.',
        step1: 'Откройте меню ≡ стола и раскройте «Лог».',
        step2:
          'Нажмите «Отменить раунд» и подтвердите кнопкой «Отменить». Очки вернутся к состоянию до этой записи.',
        step3:
          'Отменённая запись остаётся в логе зачёркнутой и приглушённой; нажмите на неё, чтобы увидеть, кто и когда её отменил. «Скрыть отменённые записи» скрывает её только у вас.',
        note: 'По умолчанию отменять могут только судьи. Организатор может разрешить игрокам за столом отменять сдачи, пока игра идёт, в «Управление → Настройки → Права». Судья может отменить последний раунд завершённой игры в течение часа, если никто из игроков уже не начал другую игру.',
      },
      finish: {
        intro:
          '«Завершить» засчитывает игру сейчас, «Прервать» отменяет её без результата.',
        bullet1:
          'После последней раздачи (по умолчанию 16, или по правилам события) игра завершается сама и открывается результат.',
        bullet2:
          '«Завершить» в меню ≡ досрочно заканчивает игру: текущие очки засчитываются, результат становится окончательным. Подтверждение объясняет это.',
        bullet3:
          '«Прервать» в меню ≡ отменяет игру: она не засчитывается и не попадает в рейтинг. Это нельзя отменить.',
        bullet4:
          'Судьи всегда могут завершить и прервать игру. По умолчанию игроки за столом могут завершить игру и прервать её до первого раунда; это меняется в разделе «Права» настроек события. В турнире завершить или прервать отдельную игру нельзя.',
      },
      results: {
        intro:
          'Когда игра заканчивается, её результат открывается на /last или на странице игры.',
        bullet1:
          'Таблица показывает итоговые ИО (очки) и ТО (турнирные очки) четырёх игроков.',
        bullet2:
          '«Показать график» рисует счёт по раундам; «Показать лог» показывает каждую запись с очками и изменениями.',
        bullet3:
          'Нажмите на строку лога, чтобы увидеть, кто и когда её внёс; «Скрыть отменённые записи» скрывает зачёркнутые строки.',
        bullet4:
          '«Сыграть ещё» на вашей последней игре открывает новую игру с теми же игроками на тех же местах.',
        note: 'Тот же лог есть в меню ≡ стола во время игры и в просмотре игры.',
      },
      watching: {
        intro:
          'Откройте «Идущие игры» или «Завершённые игры» в меню ≡ события.',
        bullet1:
          'Строка показывает прогресс раунда и четырёх игроков с очками. В завершённых играх кнопка «Показать ещё» загружает следующие.',
        bullet2:
          'Нажмите на игру, чтобы открыть её: идущая покажет стол, завершённая — результат.',
        bullet3:
          'На идущем столе кнопки ↻ и ↺ поворачивают стол, «Обновить» загружает свежие очки; сами очки не меняются.',
        bullet4:
          'В меню ≡ просмотра есть лог, фаны, отмена, «Завершить» и «Прервать» — в пределах ваших прав.',
        note: 'Судья может внести штраф из просмотра игры: нажмите на иероглиф раунда, там активны только «Штраф» и «Ложный маджонг». Во время идущего тура его остальные столы скрыты.',
      },
      rating: {
        intro: 'Откройте «Рейтинг» в меню ≡ события, чтобы увидеть таблицу.',
        bullet1:
          'Столбцы: место, игрок, игры, ТО и ИО. Нажмите на заголовок столбца, чтобы отсортировать по нему.',
        bullet2:
          'Учитываются только завершённые игры; идущие и прерванные не входят. Игроки с числом завершённых игр меньше минимума стоят ниже серым, без места.',
        bullet3:
          'Нажмите на строку игрока, чтобы открыть его статистику в этом событии.',
        bullet4:
          '«Сыгранные игры» на главной показывают ваши игры и статистику в выбранном событии: вкладка «Игры» перечисляет завершённые игры, вкладка «Статистика» — игры, места, ТО и ИО, раздачи, победы, набросы, ничьи и штрафы. «Места», «Победы» и «Штрафы» раскрываются нажатием.',
      },
      tournament: {
        intro:
          'В турнире игры не создают сами: стол из рассадки судьи появляется как «Текущая игра».',
        bullet1:
          'Когда судья публикует рассадку, ваш стол появляется в «Текущей игре» с номером тура и столом. До старта тура он пишет, что тур ещё не начался; после старта нажмите «Обновить».',
        bullet2:
          'Раунды вводят только игроки за столом. «Завершить» и «Прервать» недоступны; тур целиком ведёт и завершает судья.',
        bullet3:
          'Таймер тура идёт в центре стола. Когда время вышло, ориентируйтесь на последнюю раздачу, которую он показывает; при правиле «игра заканчивается сразу» игра завершится после «Обновить».',
        bullet4:
          'Замены занимают место игрока; если за вашим местом сидит замена или вы снялись, главная объяснит это. Сыгранные игры остаются в рейтинге.',
        related: 'Турниры',
      },
    },
    referees: {
      title: 'Судьям',
      intro:
        'Судьи отменяют раунды, завершают и прерывают игры и ведут турнирный стол. Организатор может действовать как судья, только если у него есть роль судьи.',
      sections: {
        gameActions: 'Отмена, завершение и прерывание игры',
        penalties: 'Штрафы из просмотра игры',
        log: 'Лог раундов',
        desk: 'Турнирный стол',
        tours: 'Запуск и завершение туров',
        timer: 'Таймер и добавление времени',
        substitutes: 'Замены',
        screen: 'Общий экран',
        visibility: 'Кто видит столы',
      },
      gameActions: {
        intro: 'Судья управляет игрой со стола или из просмотра через меню ≡.',
        bullet1:
          '«Лог» → «Отменить раунд» убирает последнюю запись игры; подтвердите в диалоге. Повторяйте, чтобы отменять по одной записи.',
        bullet2:
          '«Завершить» досрочно заканчивает игру и засчитывает текущие очки; «Прервать» отменяет игру, она не засчитывается. Оба действия спрашивают подтверждение.',
        bullet3:
          'Из просмотра игры то же меню управляет любой идущей игрой события, в том числе вашей собственной.',
        bullet4:
          'Судьи всегда могут завершить, прервать, отменить запись и внести штраф. Раздел «Права» события решает только, могут ли то же самое делать игроки за столом.',
        note: 'В турнире отдельную игру нельзя завершить или прервать: судья завершает или отменяет тур на пульте. Последний раунд завершённой игры судья может отменить в течение часа.',
      },
      penalties: {
        intro:
          'Судья может внести штраф в любой идущей игре события из её просмотра, в том числе в своей игре.',
        step1:
          'Откройте идущую игру и нажмите на иероглиф раунда в центре стола.',
        step2:
          'Активны только «Штраф» и «Ложный маджонг»; остальные исходы показаны недоступными.',
        step3:
          'Нажмите «−» у оштрафованного игрока, выберите «Штраф» или «Ложный маджонг» и сумму (5–60 или 30 / 60 для ложного маджонга). При необходимости включите «Конец раунда».',
        step4:
          'Нажмите OK. Штраф добавится в лог и снимет очки только с этого игрока.',
        note: 'Судья за столом вносит штраф обычным вводом раунда; настройка «Права» события решает, могут ли это делать и остальные игроки за столом.',
      },
      log: {
        intro:
          'Лог раундов находится в меню ≡ в разделе «Лог» на столе, в просмотре игры и на странице результата.',
        bullet1:
          'Каждая строка — раунд или штраф с очками и изменениями после него.',
        bullet2:
          'Нажмите на строку, чтобы увидеть, кто и когда её внёс. Отменённая запись зачёркнута и показывает, кто и когда её отменил.',
        bullet3:
          '«Скрыть отменённые записи» скрывает зачёркнутые строки только у вас.',
        bullet4:
          'Лог в меню стола совпадает с тем, что вы видите на столе; обновите стол, чтобы загрузить новые записи перед отменой.',
      },
      desk: {
        intro:
          'Турнирный пульт открывается из меню ≡ события → «Турнир» и доступен судьям.',
        bullet1:
          '«Общий экран» открывает экран для зала; «Скачать CSV» есть на странице рейтинга.',
        bullet2:
          '«Рассадка и туры»: текущий тур, его создание, публикация, старт, завершение и отмена, а также план турнира.',
        bullet3:
          '«Столы»: столы текущего или последнего тура с кнопками добавления времени и смены того, кто сидит за столом.',
        bullet4:
          '«Участники и жеребьёвка»: номера участников, «Провести жеребьёвку» / «Провести заново», снятия и список замен.',
        note: 'Организатор видит пункт «Турнир», только если у него есть роль судьи; добавьте её в «Управление → Участники».',
      },
      tours: {
        intro:
          'Каждый тур проходит на пульте путь от черновика рассадки до завершённого тура.',
        step1:
          'Проведите жеребьёвку номеров участников в «Участники и жеребьёвка» перед рассадкой первого тура.',
        step2:
          'Сгенерируйте следующую рассадку в «Рассадка и туры». Это черновик, видимый только персоналу; его можно сгенерировать заново или отменить.',
        step3:
          'Нажмите «Опубликовать для игроков»: игроки увидят свой стол и соперников как «Текущую игру». Раунды пока вводить нельзя.',
        step4:
          'Запустите тур N: таймер пошёл, все столы стали идущими играми. Раунды вводят только за столами.',
        step5:
          'Завершите тур N, когда все столы доиграли: результаты войдут в рейтинг и станут окончательными. «Отменить тур» отменяет все его игры, и тур играется заново; отмена первого тура возвращает турнир в подготовку.',
        note: 'Следующий тур можно опубликовать только после завершения текущего.',
      },
      timer: {
        intro:
          'У каждого тура один таймер с момента «Запустить тур». Он виден на столе, в просмотре, на пульте и на общем экране.',
        bullet1:
          'Правило «Когда время вышло» задаётся в «Управление → Настройки → Турнир»: доиграть текущую раздачу (по умолчанию), сыграть её и ещё несколько или сразу закончить игру.',
        bullet2:
          'По сигналу стол показывает последнюю раздачу. При правиле «игра заканчивается сразу» записи больше не принимаются; ближайшее «Обновить» или отклонённая запись завершит игру и откроет результат.',
        bullet3:
          'Чтобы добавить время одному столу, нажмите кнопку времени на пульте → «Столы» и укажите от 1 до 60 минут. Время добавляется только этому столу.',
        bullet4:
          'Идущий тур сохраняет длительность, с которой начался; изменение длины действует на следующие туры.',
      },
      substitutes: {
        intro:
          'Судья меняет того, кто сидит за столом опубликованного или идущего тура, на пульте → «Столы».',
        step1:
          'Нажмите кнопку замены у стола, чтобы открыть «Смена игрока за столом N».',
        step2:
          'Выберите место и «Кто сидит там»: замена, не сидящая за другим столом, или возвращение игрока на своё место.',
        step3:
          'Для замены выберите, что получит игрок за тур: «Результат места» или «0 / 0».',
        step4:
          'Возвращающемуся за идущий стол игроку можно выбрать штраф за опоздание («Нет», 10 или 20); он записывается штрафом в лог этой игры.',
        note: 'Очки места продолжаются со следующей раздачи. Замена не участвует в рейтинге. Добавьте замен в «Управление → Участники» с ролью «Замена».',
      },
      screen: {
        intro:
          'Общий экран — страница на всё окно для зала (проектор или телевизор); персонал открывает её с пульта кнопкой «Общий экран».',
        bullet1:
          'Верхняя строка показывает название события, тур и его состояние. «Авто» чередует рассадку и рейтинг каждые 20 секунд.',
        bullet2:
          'Переключатель вида фиксирует «Рассадку», «Рейтинг» или «Таймер». На вкладке таймера обратный отсчёт тура показан крупно.',
        bullet3:
          '«Во весь экран» скрывает шапку приложения. Страница сама обновляется и помещается в окно без прокрутки.',
        bullet4:
          'Черновик рассадки никогда не показывается: экран пишет, что рассадка готовится.',
      },
      visibility: {
        intro:
          'В турнире к видимости события всегда добавляется правило честной игры для идущих столов.',
        bullet1:
          'Во время идущего тура его столы видят только персонал (судья, наблюдатель, организатор), сам стол и игроки этого тура, уже доигравшие свою игру.',
        bullet2:
          'Черновик рассадки видят только персонал. Опубликованную рассадку видят все, кто может открыть событие.',
        bullet3:
          'Завершённые столы тура видны как любые игры. Публичное событие видно всем, приватное — только участникам.',
      },
    },
    organizers: {
      title: 'Организаторам',
      intro:
        'Организаторы создают события, задают правила и права, управляют участниками и завершают событие.',
      sections: {
        createEvent: 'Создание события',
        eventSettings: 'Настройки события',
        rules: 'Правила игры',
        permissions: 'Права',
        members: 'Участники и роли',
        invite: 'Ссылка-приглашение и заявки',
        finishEvent: 'Завершение события',
        tournamentSettings: 'Настройки турнира',
        seating: 'План рассадки',
        lifecycle: 'Жизненный цикл турнира',
      },
      createEvent: {
        intro:
          'Откройте «События» и нажмите кнопку + в правом нижнем углу (гостю сначала нужно войти).',
        step1:
          'Введите название (обязательно), описание (необязательно) и выберите тип: «Обычное» или «Турнир».',
        step2:
          'Выберите «Кто видит событие»: «Только участники» (по умолчанию) или «Все».',
        step3: 'Нажмите «Создать». Событие откроется на странице обзора.',
        note: 'Правила игры и остальные настройки задаются после создания в меню «Управление». Новый турнир начинается с 5 туров по 120 минут и доигрывания текущей раздачи по истечении времени; его организатор по умолчанию не получает ролей.',
      },
      eventSettings: {
        intro:
          'Откройте меню ≡ события → «Управление». Организатор видит вкладки «Основное», «Настройки» и «Участники» (остальные управляющие — те вкладки, на которые у них есть права).',
        bullet1:
          '«Основное»: измените название, описание и «Кто видит событие»; нажмите «Сохранить». «Только участники» скрывает событие от всех, кроме участников; «Все» показывает рейтинг, игры и участников даже гостям.',
        bullet2:
          '«Настройки»: блоки «Правила игры», «Права» и «Рейтинг»; у турнира ещё есть блок «Турнир».',
        bullet3:
          '«Участники»: ссылка-приглашение, заявки на вступление, добавление участников и их роли.',
        bullet4:
          'Завершённое событие доступно только для чтения, кроме видимости: правила, права и участники больше не меняются.',
      },
      rules: {
        intro: 'Откройте «Управление → Настройки → Правила игры».',
        bullet1:
          'Возьмите готовый набор — «Стандарт MCR» (16 раздач, минимальная рука 8) или «Короткая» (8 раздач, минимальная рука 8) — или измените «Раздачи» и «Минимальная рука» кнопками степпера.',
        bullet2:
          'Правила влияют на счёт и меняются только до первой игры. После неё они фиксируются, чтобы все игры рейтинга шли по одним правилам.',
        bullet3:
          'Каждая игра хранит правила, с которыми началась. Ложный маджонг всегда 30 или 60 очков, это не настройка.',
        note: 'Нажмите «Сохранить», чтобы применить правила.',
      },
      permissions: {
        intro:
          '«Управление → Настройки → Права» решает, что могут делать игроки за столом; судьи всегда могут завершить, прервать, отменить запись и внести штраф.',
        bullet1:
          '«Досрочно завершить игру»: «Только судьи» или «Также игроки за столом».',
        bullet2:
          '«Прервать игру»: «Только судьи», «Также игроки за столом, до первого раунда» или «Также игроки за столом, в любой момент».',
        bullet3:
          '«Отменить последнюю сдачу»: «Только судьи» или «Также игроки за столом, пока игра идёт».',
        bullet4:
          '«Вносить штрафы и ложный маджонг»: «Только судьи» или «Также игроки за столом».',
        note: 'Права можно менять в любой момент, пока событие не завершено. В турнире настройки завершения и прерывания отдельной игры не действуют.',
      },
      members: {
        intro:
          '«Управление → Участники» показывает всех участников события и их роли.',
        bullet1:
          'Нажмите на участника, чтобы изменить его роли. У участника должна остаться хотя бы одна роль; чтобы убрать все, удалите его из события.',
        bullet2:
          '«Добавить участников»: найдите пользователя по имени (от 2 букв) или ID, выберите роли и нажмите «Добавить».',
        bullet3:
          'Убрать участника можно кнопкой «Убрать» с подтверждением. Организатора убрать нельзя, а участника в идущей игре — нельзя до её конца.',
        bullet4:
          'Роли: «Игрок», «Судья», «Наблюдатель»; в турнире ещё «Замена» (не вместе с «Игроком»). Судьи ведут игры и турнирный пульт; наблюдатели видят всё, включая идущие столы. Организатор управляет событием и без ролей; чтобы действовать как судья, нужна роль «Судья».',
      },
      invite: {
        intro:
          'В «Управление → Участники» есть «Ссылка-приглашение» и «Заявки на вступление».',
        step1:
          '«Ссылка-приглашение»: нажмите «Создать ссылку», затем поделитесь ею кнопкой «Скопировать» или «Поделиться» либо покажите QR-код. Кто откроет её, войдя в аккаунт, станет игроком события.',
        step2:
          'Заменить ссылку можно кнопкой «Новая ссылка» (старая ссылка и QR перестанут работать) или выключить кнопкой «Выключить». Завершённое событие не принимает новых игроков по ссылке.',
        step3:
          '«Заявки на вступление»: включите «Принимать заявки» и нажмите «Сохранить». Это работает, пока событие публичное: вошедший не-участник видит на странице события кнопку «Попросить вступить».',
        step4:
          'Отвечайте на заявки в разделе «Заявки на вступление» кнопками «Принять» или «Отклонить». Организатор видит число ожидающих заявок рядом с «Управление» в меню события.',
        step5:
          '«Ограничить число игроков» задаёт максимум; полное событие не принимает заявки и новых игроков по ссылке, но организатор может добавлять игроков вручную.',
      },
      finishEvent: {
        intro:
          'Организатор завершает событие из меню ≡ события кнопкой «Завершить событие».',
        step1:
          'Откройте страницу события, нажмите ≡ и выберите «Завершить событие»; подтвердите в диалоге.',
        step2:
          'Событие можно завершить, только когда нет идущих игр. Завершение окончательное: новые игры, участники и изменения рейтинга недоступны; можно менять только видимость.',
        step3:
          'Турнир можно завершить только между турами: сначала завершите или отмените текущий тур.',
      },
      tournamentSettings: {
        intro:
          'У турнира в «Управление → Настройки» есть блок «Турнир» и блок «Рейтинг» с правилом равенства очков.',
        bullet1:
          '«Турнир»: «Туры», «Длина тура, минут» и «Когда время вышло» — доиграть текущую раздачу, сыграть её и ещё раздачи или сразу закончить игру.',
        bullet2:
          '«Рейтинг»: «Равные по ТО и ИО» — «Делят место» (по умолчанию) или тай-брейк (личные встречи, первые места, затем меньший номер жеребьёвки); «Скачать CSV» находится на странице рейтинга.',
        bullet3:
          'Настройки фиксируются по ходу турнира: правила игры — до первой игры; «Когда время вышло» — до старта первого тура (отмена первого тура снимает фиксацию); число туров — до старта последнего тура; длительность тура — до его старта; метод тура — до публикации его рассадки.',
        bullet4:
          'Права, штрафы, отмена записей и правило равенства можно менять в любой момент, пока турнир не завершён.',
      },
      seating: {
        intro:
          'План турнира задаёт, как будет рассажен каждый тур; судья всё равно может выбрать другой метод при генерации следующего тура.',
        bullet1:
          'Метод: «Случайная» (с минимумом повторных встреч), «Швейцарская» (соседи по текущему рейтингу играют вместе), «Интервальная» (по рейтингу с шагом k) или «Из файла» (столы из файла).',
        bullet2:
          'У швейцарской системы «Избегать повторных встреч» включено по умолчанию, у интервальной — выключено. Шаг интервальной по умолчанию равен числу столов.',
        bullet3:
          'Формат файла: одна строка на стол — tour,table,east,south,west,north — с номерами участников через запятую или точку с запятой; строка заголовка допустима. Загрузите его на пульте и выберите «Из файла» для его туров.',
        bullet4:
          'План можно менять до публикации рассадки этого тура. Недостающих игроков можно дополнить заменами при генерации тура.',
      },
      lifecycle: {
        intro: 'У турнира три состояния: «Подготовка», «Идёт» и «Завершён».',
        step1:
          'Подготовка: участники, жеребьёвка и рассадка открыты. Старт первого тура закрывает участников и переводит турнир в «Идёт».',
        step2:
          'Идёт: туры рассаживаются, публикуются, запускаются и завершаются на пульте.',
        step3:
          'Отмена первого тура до завершения любого тура возвращает турнир в подготовку: участники, жеребьёвка и зафиксированные настройки снова открыты.',
        step4:
          'Организатор завершает турнир между турами, когда ни один тур не опубликован и не идёт. Завершение окончательное: можно менять только видимость.',
      },
    },
    tournaments: {
      title: 'Турниры',
      intro:
        'Турнир проводится по турам: у каждого тура своя рассадка, таймер и рейтинг. У игроков, судей и организаторов здесь свои действия.',
      sections: {
        format: 'Формат и роли',
        participants: 'Участники и жеребьёвка',
        seating: 'Рассадка и план туров',
        tourFlow: 'Тур по шагам',
        timer: 'Таймер и правило времени',
        playing: 'Игра в туре',
        substitutes: 'Замены',
        rating: 'Рейтинг по турам',
        screen: 'Общий экран',
        lifecycle: 'Остановка, завершение и отмена',
      },
      format: {
        intro:
          'Турнир — серия туров. Каждый тур — одна игра за каждым столом со своей рассадкой и рейтингом по турам.',
        bullet1:
          'Организатор задаёт число туров и их длительность; таймер тура может закончить игры раньше по правилу времени.',
        bullet2:
          'Игроки участвуют со своих аккаунтов и играют только за столами из рассадки судьи.',
        bullet3:
          'Состояния: «Подготовка» до первого тура, «Идёт», пока играются туры, «Завершён», когда организатор закрыл турнир.',
        bullet4: 'Команд, отсечек и этапов в этой версии нет.',
      },
      participants: {
        intro:
          'Все играют со своих аккаунтов: присоединяются по ссылке-приглашению, их добавляет организатор или они отправляют заявку на вступление.',
        bullet1:
          'До первого тура судья проводит жеребьёвку номеров участников кнопкой «Провести жеребьёвку» на пульте; номера случайны и нужны для рассадки.',
        bullet2:
          'Изменение состава игроков требует новой жеребьёвки («Провести заново» спрашивает подтверждение). После старта первого тура список игроков закрывается.',
        bullet3:
          'После старта судья может отметить игрока как снявшегося; сыгранные игры остаются в рейтинге, а рассадка его больше не включает. Сами игроки из турнира выйти не могут.',
        bullet4:
          'Опоздавших решают заменами и штрафом за опоздание; приложение не отслеживает опоздания само.',
      },
      seating: {
        intro:
          'Каждый тур рассаживается одним из четырёх методов: «Случайная», «Швейцарская», «Интервальная» или «Из файла».',
        bullet1:
          'Черновик рассадки видят только персонал. После публикации каждый игрок видит свой стол и соперников; раунды начинаются только после запуска тура судьёй.',
        bullet2:
          'План турнира задаёт методы будущих туров; судья всё равно может изменить метод при генерации следующего. Швейцарская и интервальная могут избегать повторных встреч.',
        bullet3:
          'Файл рассадки перечисляет столы по номерам участников: tour,table,east,south,west,north; загруженные туры сохраняют эти столы и ветра.',
        bullet4:
          'Если игроков не хватает на целые столы, рассадку дополняют замены; пульт показывает, скольких игроков не хватает.',
      },
      tourFlow: {
        step1:
          'Судья проводит жеребьёвку и генерирует следующую рассадку черновиком. Черновик можно сгенерировать заново или отменить.',
        step2:
          'Опубликуйте рассадку: каждый игрок видит свой стол как «Текущую игру»; тур ещё не начался.',
        step3:
          'Запустите тур N: таймер пошёл, все столы стали идущими играми. Игра идёт за столами; судья может добавить время, внести штраф, отменить запись или посадить замену.',
        step4:
          'Завершите тур N, когда все столы доиграли: результаты тура войдут в рейтинг и станут окончательными. После этого можно рассадить следующий тур.',
        step5:
          '«Отменить тур» отменяет все игры тура, и он играется заново; отмена первого тура возвращает турнир в «Подготовку».',
        note: 'Следующий тур можно опубликовать только после завершения текущего.',
      },
      timer: {
        intro:
          'Таймер тура запускается кнопкой «Запустить тур» и идёт по серверному времени на столе, в просмотре, на пульте и на общем экране.',
        bullet1:
          'Правило «Когда время вышло» решает, что будет в ноль: доиграть текущую раздачу (по умолчанию), сыграть её и ещё несколько или сразу закончить игру без раздачи.',
        bullet2:
          'По сигналу стол показывает последнюю раздачу. Если игра заканчивается сразу, записи больше не принимаются, а ближайшее «Обновить» завершает игру.',
        bullet3:
          'Судья может добавить одному столу от 1 до 60 минут на пульте → «Столы». Идущий тур сохраняет длительность, с которой начался.',
      },
      playing: {
        intro:
          'В турнире игру создаёт рассадка судьи; сами игры вы не начинаете.',
        bullet1:
          'Ваш стол появляется в «Текущей игре» после публикации рассадки. Когда судья запустит тур, нажмите «Обновить» и вводите раунды как обычно.',
        bullet2:
          'Раунды вводят только игроки за столом; штрафы вносит судья или игроки, если событие это разрешает. «Завершить» и «Прервать» недоступны.',
        bullet3:
          'Когда время вышло, ориентируйтесь на последнюю раздачу из таймера; при правиле «игра заканчивается сразу» игра завершится и откроется результат.',
        bullet4:
          'Во время идущего тура его остальные столы скрыты от игроков, ещё не доигравших свою игру. Сыгранные игры остаются в рейтинге.',
      },
      substitutes: {
        intro:
          'Замена садится на место со следующей раздачи; судья меняет того, кто сидит за столом, на пульте → «Столы».',
        step1:
          'Судья нажимает кнопку замены у стола и выбирает место и того, кто будет сидеть: замену или возвращение игрока.',
        step2:
          'Для замены судья выбирает, что получит игрок этого места за тур: результат места или «0 / 0».',
        step3:
          'Опоздавшему игроку можно записать штраф за опоздание (10 или 20 очков) в лог этой игры.',
        step4:
          'Очки места продолжаются со следующей раздачи. Замены не входят в рейтинг; соперники получают обычные места и ТО.',
        note: 'Добавьте замен в «Управление → Участники» с ролью «Замена»; они не должны сидеть за другим столом.',
      },
      rating: {
        intro:
          'Откройте «Рейтинг» в меню ≡ турнира. У него два вида: «Итоги» и «По турам».',
        bullet1:
          '«Итоги» показывают таблицу после последнего завершённого тура: место, имя, ТО и ИО. «По турам» позволяют выбрать завершённый тур и показывают его таблицу.',
        bullet2:
          'Учитываются только завершённые туры; отменённые не входят. Игроки без места (ещё не играли, снялись или не играли в этом туре) показаны внизу серым.',
        bullet3:
          'При равенстве ТО и ИО настройка турнира решает, делят ли они место (по умолчанию) или их упорядочивает тай-брейк — личные встречи, первые места, затем меньший номер жеребьёвки.',
        bullet4:
          'Нажмите на строку, чтобы открыть статистику игрока в турнире. «Скачать CSV» выгружает все туры, итоги и снятия для таблиц.',
      },
      screen: {
        intro:
          'Общий экран показывает турнир для зала (проектор или телевизор). Персонал открывает его с пульта кнопкой «Общий экран».',
        bullet1:
          'Верхняя строка показывает название события, текущий тур и его состояние.',
        bullet2:
          '«Авто» чередует рассадку и рейтинг каждые 20 секунд; переключатель вида фиксирует «Рассадку», «Рейтинг» или «Таймер».',
        bullet3:
          '«Во весь экран» скрывает шапку приложения. Страница сама обновляется каждые 30 секунд и помещается в окно без прокрутки.',
        bullet4:
          'Живые очки не показываются; черновик рассадки выглядит как «рассадка готовится».',
      },
      lifecycle: {
        intro:
          'Турнир проходит три состояния: «Подготовка», «Идёт» и «Завершён».',
        step1:
          'Подготовка: участники, жеребьёвка и рассадка открыты; старт первого тура закрывает участников и переводит турнир в «Идёт».',
        step2:
          'Отмена первого тура до завершения любого тура возвращает в «Подготовку»: участники, жеребьёвка и настройки снова открыты.',
        step3:
          'Идёт: туры создаются, публикуются, запускаются, завершаются или отменяются. В рейтинг входят только завершённые туры.',
        step4:
          'Организатор завершает турнир между турами кнопкой «Завершить событие». Опубликованный или идущий тур мешает завершению; черновик рассадки удаляется. После завершения можно менять только видимость.',
      },
    },
    images: {
      login: {
        alt: 'Экран входа с вкладками «Вход» и «Регистрация», полями email и пароля',
        caption: 'Вход и регистрация на одной странице.',
      },
      events: {
        alt: 'Список событий на телефоне с поиском, вкладками «Мои» и «Публичные», карточками событий и кнопкой плюс',
        caption: 'События: вкладки, поиск и открытие события; + создаёт новое.',
      },
      join: {
        alt: 'Страница приглашения на телефоне с названием события и кнопкой «Присоединиться игроком»',
        caption:
          'Ссылка-приглашение показывает событие и присоединяет вас игроком.',
      },
      'new-game': {
        alt: 'Форма новой игры на телефоне с четырьмя полями мест Восток, Юг, Запад и Север и кнопками «Очистить», «Перемешать» и «Играть»',
        caption: 'Заполните четыре места и нажмите «Играть».',
      },
      penalty: {
        alt: 'Ввод раунда на телефоне с выбранным штрафом, знаком минус у места, выбором суммы и переключателем «Конец раунда»',
        caption: 'Ввод штрафа. Цифры совпадают с шагами ниже.',
      },
      menu: {
        alt: 'Меню игры на телефоне с разделами «Лог» и «Фаны» и кнопками «Завершить» и «Прервать»',
        caption: 'Меню ≡ игры: лог, фаны, «Завершить» и «Прервать».',
      },
      result: {
        alt: 'Страница результата игры на телефоне с итоговой таблицей и кнопками «Показать график», «Показать лог» и «Сыграть ещё»',
        caption: 'Страница результата: итоговые очки, график и лог.',
      },
      rating: {
        alt: 'Таблица рейтинга события на телефоне со столбцами место, игрок, игры, ТО и ИО',
        caption:
          'Рейтинг события; нажмите на строку, чтобы открыть статистику игрока.',
      },
      manage: {
        alt: 'Страница управления событием на телефоне с вкладками «Основное», «Настройки» и «Участники» и блоками «Правила игры», «Права» и «Рейтинг»',
        caption: 'Управление событием: «Основное», «Настройки» и «Участники».',
      },
      members: {
        alt: 'Вкладка «Участники» на телефоне с разделами «Ссылка-приглашение», «Заявки на вступление», «Добавить участников» и «Участники»',
        caption:
          'Приглашайте игроков, отвечайте на заявки и управляйте ролями.',
      },
      'tournament-desk': {
        alt: 'Турнирный пульт на телефоне с кнопкой «Общий экран» и разделами «Рассадка и туры», «Столы», «Участники и жеребьёвка»',
        caption: 'Турнирный пульт для судей.',
      },
      'tournament-table': {
        alt: 'Стол турнирной игры на телефоне с таймером тура над кнопкой раунда и кнопкой «Обновить»',
        caption: 'Турнирный стол с таймером тура.',
      },
    },
  },
  logs: {
    legend: 'Обозначения',
    noData: 'Нет данных',
    entryDetails: 'Кто внёс запись',
    enteredBy: 'Внёс {{name}} в {{time}}',
    enteredAt: 'Внесено в {{time}}',
    undoneBy: 'Отменил {{name}} в {{time}}',
    hideUndone: 'Скрыть отменённые записи',
    undoneAt: 'Отменено в {{time}}',
  },
  result: {
    table: 'Результаты игры',
    noGamesYet: 'Сыгранных игр пока нет',
    name: 'ИМЯ',
    showChart: 'Показать график',
    hideChart: 'Скрыть график',
    showLogs: 'Показать лог',
    hideLogs: 'Скрыть лог',
    playAgain: 'Сыграть ещё',
  },
  chart: {
    title: 'Счёт по раундам',
    final: 'Итог',
    start: 'Начало',
    round: 'Раунд {{round}}',
    afterRound: 'После раунда {{round}}',
    penalty: 'Раунд {{round}}, штраф{{nth}}',
    falseMahjong: 'Раунд {{round}}, ложный маджонг{{nth}}',
    nth: ' {{n}} из {{total}}',
  },
};

export default ru;

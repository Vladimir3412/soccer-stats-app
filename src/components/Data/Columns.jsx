export const columns = [
  {
    title: 'Match date',
    align: "center",
    dataIndex: 'date',
    sorter: (a, b) => new Date(a.date) - new Date(b.date),
     render: (value) => (
      <span className="text-gray-800 font-medium">{value}</span>
    ),
    width: 125,
  },
  {
    title: 'Season',
    align: "center",
    dataIndex: 'season',
    filters: [
      { text: '2025-2026', value: '2025-2026' },
      { text: '2024-2025', value: '2024-2025' },
    ],
    onFilter: (value, record) => record.season.includes(value),
    width: 100,
  },
  {
    title: 'Home team',
    align: "center",
    dataIndex: "home_team_name",
    filters: [
        { text: 'Premier League', value: 'Premier League' },
        { text: 'Бундеслига', value: 'Бундеслига' },
        { text: 'Кубок Премьер-лиги', value: 'Кубок Премьер-лиги' },
    ],
    onFilter: (value, record) => record.league.includes(value),
    width: 120,
  },
   {
    title: 'Away team',
    align: "center",
    dataIndex: "away_team_name",
    width: 120,
  },
   {
    title: 'Score',
    align: "center",
    children: [
      {
        title: 'Home score',
        align: "center",
        dataIndex: 'home_score',
         width: 70,
         render: (value) => (
          <span className='font-semibold text-gray-900'>{value}</span>
         )
      },
      {
        title: 'Away score',
        align: "center",
        dataIndex: 'away_score',
        width: 70,
        render: (value) => (
          <span className='font-semibold text-gray-900'>{value}</span>
        )
      },
    ],
  },
  {
    title: 'XG',
    align: "center",
    children: [
      {
        title: 'Home XG',
        align: "center",
        dataIndex: 'home_xg',
         width: 70,
         render: (value) => (
          <span className='font-semibold text-gray-900'>{value}</span>
         )
      },
      {
        title: 'Away XG',
        align: "center",
        dataIndex: 'away_xg',
        width: 70,
        render: (value) => (
          <span className='font-semibold text-gray-900'>{value}</span>
        )
      },
    ],
  },

  {
    title: 'Итоговый счет',
    align: "center",
    dataIndex: 'is_finished',
     width: 120,
      render: (value) => {

       const status = value ? 'Завершен' : 'Запланирован';
       const colors = {
        'Завершен': 'bg-green-100 text-green-700',
        'Запланирован': 'bg-blue-100 text-blue-700',
       };

          return (
          <span className={`px-2 py-1 rounded-md text-sm font-semibold ${colors[status]}`}>
        {status}
      </span>
          )
      }
  },

];
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';

const STAGE_CONFIG = [
  { status: 'Applied', fill: '#60a5fa', bg: '#eff6ff', text: '#1d4ed8' },
  { status: 'Interviewing', fill: '#fbbf24', bg: '#fffbeb', text: '#b45309' },
  { status: 'Offered', fill: '#34d399', bg: '#ecfdf5', text: '#047857' },
  { status: 'Rejected', fill: '#fb7185', bg: '#fff1f2', text: '#be123c' },
];

function Analytics({ companies = [] }) {
  const data = STAGE_CONFIG.map((stage) => ({
    name: stage.status,
    count: companies.filter((c) => c.status === stage.status).length,
    fill: stage.fill,
    bg: stage.bg,
    text: stage.text,
  }));

  if (companies.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '32px 16px',
          color: '#64748b',
          fontSize: '14px',
        }}
      >
        Log your first application to see your stage breakdown chart here.
      </div>
    );
  }

  return (
    <div>
      {/* Stage Summary Strip */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '18px',
        }}
      >
        {data.map((item) => (
          <div
            key={item.name}
            style={{
              backgroundColor: item.bg,
              color: item.text,
              padding: '6px 12px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: item.fill,
              }}
            />
            {item.name}: {item.count}
          </div>
        ))}
      </div>

      {/* Pastel Bar Chart */}
      <div style={{ width: '100%', height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)',
                color: '#0f172a',
                fontSize: '13px',
              }}
              formatter={(value) => [`${value} Applications`, 'Count']}
            />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={56}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;
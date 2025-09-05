import { useState } from 'react';

export default function App() {
  const [entries, setEntries] = useState([
    { date: '20.07.25', km: 5.7 },
    { date: '19.07.25', km: 14.2 },
    { date: '18.07.25', km: 3.4 },
  ]);

  const [date, setDate] = useState('');
  const [km, setKm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !km) return;

    const [year, month, day] = date.split('-');
    const formattedDate = `${day}.${month}.${year.slice(2)}`;

    const kmValue = parseFloat(km);

    const existingIndex = entries.findIndex(entry => entry.date === formattedDate);

    if (existingIndex > -1) {
      const updated = [...entries];
      updated[existingIndex].km += kmValue;
      setEntries(updated);
    } else {
      const newEntry = { date: formattedDate, km: kmValue };
      const updated = [...entries, newEntry];

      updated.sort((a, b) => {
        const [d1, m1, y1] = a.date.split('.').map(Number);
        const [d2, m2, y2] = b.date.split('.').map(Number);
        return new Date(2000 + y1, m1 - 1, d1) - new Date(2000 + y2, m2 - 1, d2);
      });

      setEntries(updated);
    }

    setDate('');
    setKm('');
  };

  const handleDelete = (dateToDelete) => {
    setEntries(entries.filter(entry => entry.date !== dateToDelete));
  };

  return (
    <div style={styles.container}>
      <h2>Учёт тренировок</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="number"
          step="0.1"
          placeholder="км"
          value={km}
          onChange={(e) => setKm(e.target.value)}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>OK</button>
      </form>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Дата</th>
            <th style={styles.th}>км</th>
            <th style={styles.th}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <tr key={index}>
              <td style={styles.td}>{entry.date}</td>
              <td style={styles.td}>{entry.km.toFixed(1)}</td>
              <td style={styles.td}>
                <button onClick={() => handleDelete(entry.date)} style={styles.deleteBtn}>
                  ✘
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '20px',
    fontFamily: 'sans-serif',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  input: {
    padding: '8px',
    border: '1px solid #ccc',
    borderRadius: '4px',
  },
  button: {
    padding: '8px 12px',
    border: '1px solid ',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
  },
  th: {
    backgroundColor: '#f2f2f2',
    padding: '10px',
    textAlign: 'left',
    borderBottom: '2px solid #ddd',
  },
  td: {
    padding: '10px',
    borderBottom: '1px solid #eee',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    color: '#c00',
  },
};
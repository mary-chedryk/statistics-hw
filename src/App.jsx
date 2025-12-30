import data from './data.json'; 
import Statistics from './components/Statistics/Statistics';

export const App = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#e7ecf2',
        padding: '40px',
      }}
    >

      <Statistics title="Upload stats" stats={data} />


      <Statistics stats={data} />
    </div>
  );
};
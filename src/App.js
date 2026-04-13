import './App.css';
import Header from './Header';
import MemberList from './MemberList';
import Section from './Section';
import Aboutus from './Aboutus';

function App() {
  return (
    <div>
      <Header />

      <div className='center-screen'>
        <Section>
          <Aboutus />
        </Section>

        <Section title="Members">
          <MemberList />
        </Section>
      </div>
    </div>
  );
}

export default App;
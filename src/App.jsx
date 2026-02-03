import Player from './components/Player/Player.jsx';
import Timer from './components/Timer/Timer.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <Timer title={'Easy'} challengeTime={1}/>
        <Timer title={'not Easy'} challengeTime={5}/>
        <Timer title={'getting tough'} challengeTime={10}/>
        <Timer title={'pros only'} challengeTime={15}/>
      </div>
    </>
  );
}

export default App;

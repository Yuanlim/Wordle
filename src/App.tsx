import React, { useState } from 'react';
import './App.css';
import Game from './component/Game';
import Welcome from './component/Welcome';


function App() {
	// State management
	const [canGuessTimes, setCanGuessTimes] = useState<number>(6);
	const [unmountWelcome, setUnmountWelcome] = useState<boolean>(false);

	return (
		<div className="App">
			{!unmountWelcome && <Welcome
				setCanGuessTimes={setCanGuessTimes}
				setUnmountWelcome={setUnmountWelcome}
			/>}
			{unmountWelcome && <Game canGuessTimes={canGuessTimes} />}
		</div >
	);
}

export default App;



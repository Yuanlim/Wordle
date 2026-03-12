import React, { Dispatch, SetStateAction } from 'react'
import '../Welcome.css'

type Props = {
    setCanGuessTimes: Dispatch<SetStateAction<number>>,
    setUnmountWelcome: Dispatch<SetStateAction<boolean>>
}


function Welcome({ setCanGuessTimes, setUnmountWelcome }: Props) {
    return (
        <div className='Welcome'>
            <div className='WelcomeContextContainer'>
                <h1 className='WelcomeTitle'>Welcome to <span style={{ color: "lightgreen" }}>Wordle</span></h1>
                <h2 className='WelcomeRulesTitle'>Rules</h2>
                <ol className='WelcomeOl'>
                    <li>If exceeded available guess times. You lose.</li>
                    <li>There must no be empty character before submitted word.</li>
                    <li>Submitted: show "green" → right position and correct character.</li>
                    <li>Submitted: show "yellow" → wrong position and included character.</li>
                    <li>Submitted: show "gray" → not included character.</li>
                </ol>

                <form className='WelcomeInputContainer' onSubmit={e => e.preventDefault()}>
                    <label className='WelcomeGuessLabel'>Maximum Guess Time:</label>
                    <input type="number" name="guessTime" id="guessTimeInput" required
                        max={6}
                        min={1}
                        onChange={(e) => {
                            if (!e.target.value.search(/^[0-9]{1,}$/)) { // validate is number, use prev state if not
                                setCanGuessTimes(Number(e.target.value))
                            }
                        }}
                    />
                    <button type="submit" className="WelcomeButton" onClick={
                        () => setUnmountWelcome(true)
                    }>
                        Ok
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Welcome
import React, { useEffect, useState } from 'react';
import GuessLetterRow from './GuessLetterRow';
import { useAppDispatch, useAppSelector } from '../hook/useReduxHook';
import { setWord } from '../redux/gameWord';

type Props = { canGuessTimes: number }

function Game({ canGuessTimes }: Props) {
    // State management
    const [guessedWord, setGuessedWord] = useState<Record<number, string>>({});
    const [submitted, setSubmitted] = useState<Record<number, boolean>>({});
    const [currGuessTimes, setCurrGuessTimes] = useState<number>(0);
    const wordState = useAppSelector(state => state.word);
    const dispatch = useAppDispatch();

    useEffect(() => {

        dispatch(setWord("HELLO"))

        for (let index = 0; index < canGuessTimes; index++) {
            setSubmitted(prevSub => {
                return { ...prevSub, [index]: false }
            })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [canGuessTimes])

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            // Validation on only char
            if (event.key.search(/^[a-zA-Z]$/)) {
                // Backspace, delete?
                if (event.key === 'Backspace' || event.key === 'Delete')
                    setGuessedWord(prevGuessWord => ({
                        ...prevGuessWord,
                        [currGuessTimes]: prevGuessWord[currGuessTimes].slice(0, -1)
                    }));
                return;
            }

            // Row full of words -> ignore
            if (guessedWord[currGuessTimes] && guessedWord[currGuessTimes].length >= wordState.theWordLength)
                return;

            setGuessedWord(prevGuessedWord => ({
                ...prevGuessedWord,
                [currGuessTimes]: prevGuessedWord[currGuessTimes] ?
                    prevGuessedWord[currGuessTimes] + event.key.toUpperCase() :
                    event.key.toUpperCase()
            }));
        }

        // Capture: {order difference} Fires immediately when press 
        window.addEventListener("keydown", onKeyDown, { capture: true });

        return () => {
            window.removeEventListener("keydown", onKeyDown, { capture: true });
        };
    })

    const resetHandler = (): void => {
        setCurrGuessTimes(0);
        setGuessedWord({});
        setSubmitted({});
    }

    return (
        <main>
            <div className='guessWordBox'>
                {Array.from({ length: canGuessTimes }, (_, index) =>
                    <GuessLetterRow
                        key={index}
                        guessedWord={guessedWord[index] ? guessedWord[index] : undefined}
                        wordLength={wordState.theWordLength}
                        submitted={submitted[index]}
                    />)
                }
            </div>
            <div className='buttonContainer'>
                <button type="submit" className='submitButton' onClick={
                    () => {
                        // No word submit or not exact same length as answer, immediate return
                        if (!guessedWord[currGuessTimes] || guessedWord[currGuessTimes].length !== wordState.theWordLength)
                            return;

                        setSubmitted(prevSub => {
                            return { ...prevSub, [currGuessTimes]: true }
                        })
                        setCurrGuessTimes(prevCurr => prevCurr + 1);
                    }
                }>Submit</button>
                <button type="reset" className='resetButton' onClick={resetHandler}>Reset</button>
            </div>
        </main>
    );
}

export default Game
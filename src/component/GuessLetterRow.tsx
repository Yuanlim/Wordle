import React, { memo } from "react";
import DisplayLetter from './DisplayLetter';
import { useAppSelector } from "../hook/useReduxHook";

type Props = {
  guessedWord?: string,
  wordLength: number,
  submitted: boolean
}

// check while insert new characters
const GuessLetterRow = memo(({ guessedWord, wordLength, submitted }: Props) => {
  const wordState = useAppSelector(state => state.word);

  const displayDecisionFunc = () => {
    // Check is an empty guess row
    if (!guessedWord) // empty boxes
      return Array.from({ length: wordLength }, (_, index) =>
        <DisplayLetter key={index} myLetter={""} />
      );

    // check correct guess
    if (submitted && guessedWord === wordState.theWord)
      return guessedWord.split("").map((c, index) =>
        <DisplayLetter key={index} style={{ backgroundColor: "#6ca965" }} myLetter={c} />
      )

    // char to array
    let charArray: string[] = guessedWord.split("");
    const ansArray: string[] = wordState.theWord.split("");

    // append the missing char
    for (let index = 0; index < wordState.theWordLength - guessedWord.length; index++) {
      charArray.push("");
    };

    return charArray.map((c, index) => {
      if (!submitted) // Not submitted
        return <DisplayLetter key={index} myLetter={c} />

      if (ansArray[index] === charArray[index]) {
        // char guess correctly, in the right spot
        return <DisplayLetter key={index} style={{ backgroundColor: "#6ca965" }} myLetter={c} />
      } else if (ansArray.includes(charArray[index])) {
        // there is this char in this word, but wrong pos
        return <DisplayLetter key={index} style={{ backgroundColor: "#c8b653" }} myLetter={c} />
      }
      // there is not this char in this word
      return <DisplayLetter key={index} style={{ backgroundColor: "#787c7f" }} myLetter={c} />
    });
  }

  return (
    <div className='guessLetterRow'>
      {displayDecisionFunc()}
    </div>
  );
});

export default GuessLetterRow;
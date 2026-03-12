import React, { CSSProperties } from "react";

type Props = {
  myLetter: string
  style?: CSSProperties
}

function DisplayLetter({ myLetter, style }: Props) {
  return (
    <div className='letterBox' style={style}>
      {myLetter}
    </div>
  );
}

export default DisplayLetter;
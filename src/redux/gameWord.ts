import { createSlice, PayloadAction } from "@reduxjs/toolkit"

type wordSliceType = { theWord: string, theWordLength: number };

const initialState: wordSliceType = {
    theWord: "",
    theWordLength: 0
};


// TODO: fetch from backend
export const wordSlice = createSlice({
    name: "word",
    initialState,
    reducers: {
        setWord(state, action: PayloadAction<string>) {
            state.theWord = action.payload;
            state.theWordLength = action.payload.length;
        },
    },
    // extraReducers: (builder) => {
    //     builder
    //         .addCase(checkAuthorized.rejected, (state) => {
    //             state.authorized = false;
    //         })
    //         .addCase(checkAuthorized.fulfilled, (state, action) => {
    //             return action.payload;
    //         })
    //         .addCase(requestLogin.rejected, (state) => {
    //             state.authorized = false;
    //         });
    // },
});

export const {setWord} = wordSlice.actions;


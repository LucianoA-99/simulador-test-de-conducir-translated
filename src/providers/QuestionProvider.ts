export type LocalizedText = {
    es: string;
    ru?: string;
};

export type Question = {
    text: LocalizedText,
    image?:string,
    options: LocalizedText[],
    correctIndex:number
}

/** Raw data shape before provider normalization (legacy string fields). */
export type RawQuestion = {
    text: string | LocalizedText,
    image?: string,
    options: (string | LocalizedText)[],
    correctIndex: number,
}

export const toLocalizedText = (text: string | LocalizedText): LocalizedText =>
    typeof text === 'string' ? { es: text } : text;

export const normalizeQuestion = (question: RawQuestion): Question => ({
    ...question,
    text: toLocalizedText(question.text),
    options: question.options.map(toLocalizedText),
});

export type SourceLink = {
    name:string,
    link?:string,
    index?:number
}

export type NumeredQuestion = {
    number:number,
    numberInProvider:number,
    source:SourceLink
} & Question;

export interface IQuestionProvider {
    totalQuestions:()=>number;
    getQuestion: ( index:number ) => Question;
    get source():SourceLink;
}
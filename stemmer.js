// const dictionary = require('./dictionary.json');
const dictionary = [
    {
        "word": "TABA-TABA",
        "lang": "Tagalog",
        "definitions": [
            {
                "pos": "v.",
                "definition": [
                    "to pay attention to; to take care of",
                    "to remind; to notify; to advise"
                ]
            }
        ],
        "synonyms": [
            "magbigay-alam",
            "magpatalastas"
        ],
        "id": 61,
        "syllabication": "a/ba/hin"
    },
    {
        "word": "ANO-ANO",
        "lang": "Tagalog",
        "definitions": [
            {
                "pos": "v.",
                "definition": [
                    "to pay attention to; to take care of",
                    "to remind; to notify; to advise"
                ]
            }
        ],
        "synonyms": [
            "magbigay-alam",
            "magpatalastas"
        ],
        "id": 61,
        "syllabication": "a/ba/hin"
    },
];

const verifyRootWord = [
    {
        word: "kausap",
        rootWord: "usap"
    }
]

const words = dictionary.map((text) => {
    return text.word;
})

function stem_dup(text) {
    if (text.includes("-")) {
        const [x, y] = text.split("-");

        if (x === y) {
            return x;
        }
    }
}

// Check C-um-V ex: humawak, kumain
function stem_actor_first_indicative__infinitive_and_completed(text) {
    const splitText = text.split("");
    let stem;

    if (splitText[1] === "u" && splitText[2] === "m") {
        stem = splitText[0] + splitText.slice(3).join("");

        stem = stem_actor_second_indicative_progressive(stem);

        return stem;
    }
    else {
        stem = stem_actor_second_indicative_progressive(text)
    }

    return stem;
}

function stem_actor_second_indicative_progressive(text) {
    const firstCV = text.slice(0, 2);
    const secondCV = text.slice(2, 4);

    if (firstCV === secondCV) {

        return text = text.slice(2);
    }

    return text;
}

// console.log(words.slice(0, 10));
// console.log("abakada".split(''))
console.log(stem_actor_first_indicative__infinitive_and_completed("kumakausap"));

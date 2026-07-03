const fs = require("node:fs")
const path = require("node:path")
const readline = require("node:readline")

const notesDirectory = path.join(__dirname, "notes");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function initializeNotesDirectory() {
    if (!fs.existsSync(notesDirectory)) {
        fs.mkdirSync(notesDirectory)
    }
}

function listNotes() {
    const notes = fs.readdirSync(notesDirectory)

    if (notes.length === 0) {
        console.log("nenhuma nota encontrada!")
    } else {
        console.log("notas disponíveis")
        notes.forEach((note, index) => {
            console.log(`${index + 1} - ${note}`)
        })
    }

}

function readNote() {
    listNotes();

    rl.question("Digite o número da nota que deseja ler: ", (index) => {
        const notes = fs.readdirSync(notesDirectory);
        const selectedNote = notes[index - 1];

        if (!selectedNote) {
            console.log("Número da nota inválido!");
        } else {
            const notePath = path.join(notesDirectory, selectedNote);
            const content = fs.readFileSync(notePath, "utf-8");
            console.log(content);
        }

        askForNextAction();
    })
}

function createNote() {
    rl.question("Digite o nome da nota: ", (noteName) => {
        const notePath = path.join(notesDirectory, noteName);

        rl.question("Digite o conteúdo na nota:\n", (content) => {
            fs.writeFileSync(notePath + ".txt", content, "utf-8");
            console.log(`Nota ${noteName} criada com sucesso!`);

            askForNextAction();
        })
    })
}

function deleteNote() {
    listNotes();

    rl.question("Digite o número da nota que quer excluir: ", (index) => {
        const notes = fs.readdirSync(notesDirectory);
        const selectedNote = notes[index - 1];

        if(!selectedNote) {
            console.log("Número de nota inválido!");
        } else {
            const notePath = path.join(notesDirectory, selectedNote);
            fs.unlinkSync(notePath);
            console.log("Nota excluída com sucesso!");
        }

        askForNextAction();
    })
}

function askForNextAction() {
    rl.question("\nDeseja continuar com mais ações? (s/n) ", (answer) => {
        if (answer.toLocaleLowerCase() === "s") {
            main()
        } else {
            console.log("Encerrando...");
            rl.close();
            process.exit(0);
        }
    })
}

function main() {
    initializeNotesDirectory();

    console.clear();
    console.log("------------------------------");
    console.log("Notas Rápidas no Terminal v1.0");
    console.log("------------------------------\n");

    console.log("Escolha uma opção:")
    console.log("1. listar notas")
    console.log("2. ler uma nota")
    console.log("3. criar uma nova nota")
    console.log("4. excluir uma nota")
    console.log("x. sair")

    rl.question("Digite o número da opção desejada: ", (option) => {
        switch (option) {
            case "1":
                listNotes();
                askForNextAction()
                break;
            case "2":
                readNote()
                break;
            case "3":
                createNote()
                break;
            case "4":
                deleteNote()
                break;
            case "x":
                console.log("Saindo...");
                rl.close();
                process.exit(0);
            default:
                console.log("Opção inválida!");
                break;
        }
    })
}

main()
